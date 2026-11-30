'use strict';

// ================================================
// DOM ELEMENTS
// ================================================

const $ = selector => document.querySelector(selector);

const formLogin = $('#login-form');
const formTransfer = $('#transfer-form');
const formLoan = $('#loan-form');
const formClose = $('#close-form');

const labelWelcome = $('.welcome');
const labelDate = $('.date');
const labelBalance = $('.balance__value');

const labelSumIn = $('.summary__value--in');
const labelSumOut = $('.summary__value--out');
const labelSumInterest = $('.summary__value--interest');

const labelTimer = $('.timer');

const containerApp = $('.app');
const containerMovements = $('.movements');

const inputLoginUsername = $('#login-user');
const inputLoginPin = $('#login-pin');

const inputTransferTo = $('#transfer-to');
const inputTransferAmount = $('#transfer-amount');

const inputLoanAmount = $('#loan-amount');

const inputCloseUsername = $('#close-user');
const inputClosePin = $('#close-pin');

const btnSort = $('.btn--sort');

// ================================================
// CONFIGURATION
// ================================================

const CONFIG = {
  storageKey: 'bankist-accounts',
  sessionKey: 'currentUser',
  logoutTime: 300,
  loanDelay: 2500,
  minimumInterest: 1,
  currencyDecimals: 2,
};

// ================================================
// STATE
// ================================================

let currentAccount = null;
let logoutInterval = null;
let sorted = false;

const pendingLoans = new Map();

// ================================================
// VALIDATION
// ================================================

const isValidAmount = amount =>
  Number.isFinite(amount) &&
  amount > 0 &&
  Number.isSafeInteger(Math.round(amount * 100)) &&
  Number(amount.toFixed(2)) === amount;

const isValidPin = pin => /^\d{4}$/.test(pin);

const isActiveAccount = account => accounts.includes(account);

const toCents = amount => Math.round(amount * 100);

const fromCents = cents => cents / 100;

// ================================================
// USERNAMES
// ================================================

const createUsernames = function (accountList) {
  accountList.forEach(account => {
    account.username = account.owner
      .trim()
      .toLowerCase()
      .split(/\s+/)
      .map(name => name[0])
      .join('');
  });
};

// ================================================
// STORAGE
// ================================================

const saveAccounts = function () {
  try {
    localStorage.setItem(CONFIG.storageKey, JSON.stringify(accounts));

    return true;
  } catch (error) {
    console.error('Storage error:', error);

    showMessage('Unable to save changes. Please try again.', 'error');

    return false;
  }
};

// ================================================
// FORMATTING
// ================================================

const formatCurrency = function (amount, locale, currency) {
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency,
    minimumFractionDigits: CONFIG.currencyDecimals,
    maximumFractionDigits: CONFIG.currencyDecimals,
  }).format(amount);
};

const formatMovementDate = function (date, locale) {
  if (Number.isNaN(date.getTime())) {
    return 'Unknown date';
  }

  const today = new Date();

  const todayStart = new Date(
    today.getFullYear(),
    today.getMonth(),
    today.getDate(),
  );

  const dateStart = new Date(
    date.getFullYear(),
    date.getMonth(),
    date.getDate(),
  );

  const daysPassed = Math.round((todayStart - dateStart) / 86400000);

  if (daysPassed === 0) return 'Today';
  if (daysPassed === 1) return 'Yesterday';
  if (daysPassed > 1 && daysPassed <= 7) {
    return `${daysPassed} days ago`;
  }

  return new Intl.DateTimeFormat(locale).format(date);
};

// ================================================
// MESSAGES
// ================================================

const showMessage = function (message, type = 'success') {
  labelWelcome.textContent = message;

  labelWelcome.classList.remove('success', 'error', 'pending');

  if (type) {
    labelWelcome.classList.add(type);
  }
};

// ================================================
// ACCOUNT DISPLAY
// ================================================

const displayCurrentDate = function (account) {
  labelDate.textContent = new Intl.DateTimeFormat(account.locale, {
    hour: 'numeric',
    minute: 'numeric',
    day: 'numeric',
    month: 'numeric',
    year: 'numeric',
  }).format(new Date());
};

const displayMovements = function (account, sort = false) {
  containerMovements.innerHTML = '';

  const movements = account.movements.map((movement, index) => ({
    movement,
    date: account.movementsDates[index],
  }));

  if (sort) {
    movements.sort((a, b) => a.movement - b.movement);
  } else {
    movements.reverse();
  }

  movements.forEach((item, index) => {
    const type = item.movement > 0 ? 'deposit' : 'withdrawal';

    const movementDate = new Date(item.date);

    const row = document.createElement('div');
    row.className = 'movements__row';

    const typeElement = document.createElement('div');
    typeElement.className = `movements__type movements__type--${type}`;

    typeElement.textContent = `${index + 1} ${type}`;

    const dateElement = document.createElement('div');
    dateElement.className = 'movements__date';

    dateElement.textContent = formatMovementDate(movementDate, account.locale);

    const valueElement = document.createElement('div');
    valueElement.className = 'movements__value';

    valueElement.textContent = formatCurrency(
      item.movement,
      account.locale,
      account.currency,
    );

    row.append(typeElement, dateElement, valueElement);

    containerMovements.appendChild(row);
  });
};

// ================================================
// CALCULATIONS
// ================================================

const calcBalance = function (account) {
  return account.movements.reduce(
    (sum, movement) => sum + toCents(movement),
    0,
  );
};

const calcDisplayBalance = function (account) {
  const balance = fromCents(calcBalance(account));

  account.balance = balance;

  labelBalance.textContent = formatCurrency(
    balance,
    account.locale,
    account.currency,
  );
};

const calcDisplaySummary = function (account) {
  const movements = account.movements;

  const incomes = movements
    .filter(movement => movement > 0)
    .reduce((sum, movement) => sum + toCents(movement), 0);

  const outcomes = movements
    .filter(movement => movement < 0)
    .reduce((sum, movement) => sum + toCents(movement), 0);

  const interest = movements
    .filter(movement => movement > 0)
    .reduce((sum, deposit) => {
      const value = toCents((deposit * account.interestRate) / 100);

      return value >= 100 ? sum + value : sum;
    }, 0);

  labelSumIn.textContent = formatCurrency(
    fromCents(incomes),
    account.locale,
    account.currency,
  );

  labelSumOut.textContent = formatCurrency(
    fromCents(Math.abs(outcomes)),
    account.locale,
    account.currency,
  );

  labelSumInterest.textContent = formatCurrency(
    fromCents(interest),
    account.locale,
    account.currency,
  );
};

// ================================================
// UPDATE UI
// ================================================

const updateUI = function (account) {
  displayMovements(account, sorted);
  calcDisplayBalance(account);
  calcDisplaySummary(account);
};

// ================================================
// MOVEMENTS
// ================================================

const addMovement = function (account, amount) {
  account.movements.push(amount);
  account.movementsDates.push(new Date().toISOString());
};

// ================================================
// TIMER MANAGEMENT
// ================================================

const clearLogoutTimer = function () {
  if (logoutInterval) {
    clearInterval(logoutInterval);
    logoutInterval = null;
  }
};

const clearPendingLoans = function (account) {
  const timeouts = pendingLoans.get(account);

  if (!timeouts) return;

  timeouts.forEach(timeout => clearTimeout(timeout));

  pendingLoans.delete(account);
};

const logout = function () {
  if (currentAccount) {
    clearPendingLoans(currentAccount);
  }

  clearLogoutTimer();

  sessionStorage.removeItem(CONFIG.sessionKey);

  currentAccount = null;
  sorted = false;

  containerApp.style.opacity = '0';

  labelWelcome.textContent = 'Log in to get started';

  labelWelcome.classList.remove('success', 'error', 'pending');

  labelTimer.textContent = '05:00';

  formTransfer.reset();
  formLoan.reset();
  formClose.reset();
};

const startLogoutTimer = function () {
  let remainingTime = CONFIG.logoutTime;

  const tick = function () {
    const minutes = String(Math.floor(remainingTime / 60)).padStart(2, '0');

    const seconds = String(remainingTime % 60).padStart(2, '0');

    labelTimer.textContent = `${minutes}:${seconds}`;

    if (remainingTime <= 0) {
      logout();
      return;
    }

    remainingTime--;
  };

  tick();

  logoutInterval = setInterval(tick, 1000);
};

const resetLogoutTimer = function () {
  clearLogoutTimer();
  startLogoutTimer();
};

// ================================================
// AUTHENTICATION
// ================================================

const login = function (account) {
  currentAccount = account;

  sessionStorage.setItem(CONFIG.sessionKey, account.username);

  sorted = false;

  showMessage(`Welcome back, ${account.owner.split(' ')[0]}`);

  containerApp.style.opacity = '1';

  displayCurrentDate(account);
  updateUI(account);

  resetLogoutTimer();
};

const restoreSession = function () {
  const username = sessionStorage.getItem(CONFIG.sessionKey);

  if (!username) return;

  const account = accounts.find(account => account.username === username);

  if (!account) {
    sessionStorage.removeItem(CONFIG.sessionKey);
    return;
  }

  login(account);
};

createUsernames(accounts);

restoreSession();

// ================================================
// LOGIN FORM
// ================================================

formLogin.addEventListener('submit', function (event) {
  event.preventDefault();

  const username = inputLoginUsername.value.trim();
  const pin = inputLoginPin.value;

  const account = accounts.find(account => account.username === username);

  if (!account || !isValidPin(pin) || account.pin !== Number(pin)) {
    showMessage('Invalid username or PIN', 'error');

    inputLoginPin.value = '';

    return;
  }

  formLogin.reset();

  login(account);

  window.scrollTo({
    top: 0,
    behavior: 'smooth',
  });
});

// ================================================
// TRANSFER MONEY
// ================================================

formTransfer.addEventListener('submit', function (event) {
  event.preventDefault();

  if (!currentAccount) return;

  const receiverUsername = inputTransferTo.value.trim();

  const amount = Number(inputTransferAmount.value);

  const receiverAccount = accounts.find(
    account => account.username === receiverUsername,
  );

  if (
    !isValidAmount(amount) ||
    !receiverAccount ||
    receiverAccount === currentAccount ||
    !isActiveAccount(receiverAccount) ||
    calcBalance(currentAccount) < toCents(amount)
  ) {
    showMessage('Invalid transfer details', 'error');
    return;
  }

  addMovement(currentAccount, -amount);
  addMovement(receiverAccount, amount);

  if (!saveAccounts()) {
    currentAccount.movements.pop();
    currentAccount.movementsDates.pop();

    receiverAccount.movements.pop();
    receiverAccount.movementsDates.pop();

    updateUI(currentAccount);
    return;
  }

  formTransfer.reset();

  updateUI(currentAccount);
  resetLogoutTimer();

  showMessage('Transfer completed successfully!', 'success');
});

// ================================================
// REQUEST LOAN
// ================================================

formLoan.addEventListener('submit', function (event) {
  event.preventDefault();

  if (!currentAccount) return;

  const amount = Number(inputLoanAmount.value);

  if (!isValidAmount(amount)) {
    showMessage('Please enter a valid amount', 'error');
    return;
  }

  const isEligible = currentAccount.movements.some(
    movement => movement >= amount * 0.1,
  );

  if (!isEligible) {
    showMessage('Loan request rejected', 'error');
    inputLoanAmount.value = '';
    return;
  }

  const requestingAccount = currentAccount;

  inputLoanAmount.value = '';

  showMessage('Loan request is being processed...', 'pending');

  const loanTimeout = setTimeout(function () {
    const timeouts = pendingLoans.get(requestingAccount);

    timeouts?.delete(loanTimeout);

    if (timeouts?.size === 0) {
      pendingLoans.delete(requestingAccount);
    }

    if (
      currentAccount !== requestingAccount ||
      !isActiveAccount(requestingAccount)
    ) {
      return;
    }

    addMovement(requestingAccount, amount);

    if (!saveAccounts()) {
      requestingAccount.movements.pop();
      requestingAccount.movementsDates.pop();

      updateUI(requestingAccount);
      return;
    }

    updateUI(requestingAccount);

    resetLogoutTimer();

    showMessage('Loan approved successfully!', 'success');
  }, CONFIG.loanDelay);

  if (!pendingLoans.has(requestingAccount)) {
    pendingLoans.set(requestingAccount, new Set());
  }

  pendingLoans.get(requestingAccount).add(loanTimeout);
});

// ================================================
// CLOSE ACCOUNT
// ================================================

formClose.addEventListener('submit', function (event) {
  event.preventDefault();

  if (!currentAccount) return;

  const username = inputCloseUsername.value.trim();
  const pin = inputClosePin.value;

  const isValid =
    username === currentAccount.username &&
    isValidPin(pin) &&
    Number(pin) === currentAccount.pin;

  if (!isValid) {
    showMessage('Invalid username or PIN', 'error');
    formClose.reset();
    return;
  }

  const accountIndex = accounts.indexOf(currentAccount);

  if (accountIndex === -1) return;

  const deletedAccount = currentAccount;

  accounts.splice(accountIndex, 1);

  if (!saveAccounts()) {
    accounts.splice(accountIndex, 0, deletedAccount);

    return;
  }

  clearPendingLoans(deletedAccount);

  formClose.reset();

  logout();

  showMessage('Account closed successfully!', 'success');
});

// ================================================
// SORT MOVEMENTS
// ================================================

btnSort.addEventListener('click', function () {
  if (!currentAccount) return;

  sorted = !sorted;

  displayMovements(currentAccount, sorted);
});
