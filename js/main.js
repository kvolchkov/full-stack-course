console.log('Домашнє завдання 15');

/*
 * Завдання 1. Створити userObj з полями firstName, lastName та age.
 * Перевірка: console.log(userObj)
 */

// TODO: userObj
const userObj = {
  firstName: 'John',
  lastName: 'Smith',
  age: 30,
  fullName: function () {
    return this.firstName + ' ' + this.lastName;
  },
};
console.log(
  'Завдання 1. Створити userObj з полями firstName, lastName та age.'
);
console.log(userObj);
console.log('==========');

/*
 * Завдання 2. Додати userObj.fullName(), що повертає ім'я та прізвище через пробіл.
 * Очікувано: userObj.fullName() === 'John Smith'
 */
console.log(
  "Завдання 2. Додати userObj.fullName(), що повертає ім'я та прізвище через пробіл."
);
console.log(userObj.fullName());
console.log('==========');

/*
 * Завдання 3. defUpperStr(str) повертає рядок у верхньому регістрі.
 * Без аргументу повертається 'DEFAULT TEXT'. Не використовувати if.
 */

function defUpperStr(str) {
  return (str ?? 'DEFAULT TEXT').toUpperCase();
}
console.log(
  'Завдання 3. defUpperStr(str) повертає рядок у верхньому регістрі.'
);
console.log(defUpperStr(userObj.firstName));
console.log(defUpperStr());
console.log('==========');

/*
 * Завдання 4. evenFn(n) повертає парні числа 1..n через for.
 * Для від'ємного або нечислового n повертається [].
 * Очікувано: evenFn(10) → [2, 4, 6, 8, 10]
 */

// TODO: evenFn
function evenFn(n) {
  let result = [];
  if (typeof n !== 'number' || n < 0 || !Number.isFinite(n)) {
    return result;
  }

  for (let i = 1; i <= n; i++) {
    if (i % 2 === 0) {
      result.push(i);
    }
  }

  return result;
}
console.log('Завдання 4. evenFn(n) повертає парні числа 1..n через for');
console.log(evenFn(10));
console.log(evenFn(15));
console.log(evenFn(-10));
console.log(evenFn('test'));
console.log('==========');

/*
 * Завдання 5. weekFn(n) використовує switch для числових цілих днів 1..7.
 * Для дробу, рядка або числа поза межами повертається null.
 */

// TODO: weekFn
function weekFn(n) {
  let day;
  switch (n) {
    case 1:
      day = 'Понеділок';
      break;
    case 2:
      day = 'Вівторок';
      break;
    case 3:
      day = 'Середа';
      break;
    case 4:
      day = 'Четвер';
      break;
    case 5:
      day = 'П’ятниця';
      break;
    case 6:
      day = 'Субота';
      break;
    case 7:
      day = 'Неділя';
      break;

    default:
      day = null;
      break;
  }
  return day;
}
console.log(
  'Завдання 5. weekFn(n) використовує switch для числових цілих днів 1..7.'
);
console.log(weekFn(7));
console.log(weekFn(9));
console.log(weekFn('2'));
console.log(weekFn(0.5));
console.log('==========');

/*
 * Завдання 6. ageClassification(n) використовує читабельний if/else.
 * < 0 → null; 0..24 → 'Дитинство'; >24..44 → 'Молодість';
 * >44..65 → 'Зрілість'; >65..75 → 'Старість'; >75..90 → 'Довголіття';
 * >90..122 → 'Рекорд'; >122 → null.
 * Вкладені тернарні вирази не є вимогою.
 */

function ageClassification(age) {
  let classification;
  if (typeof age !== 'number') {
    classification = null;
  } else if (age >= 0 && age <= 24) {
    classification = 'Дитинство';
  } else if (age > 24 && age <= 44) {
    classification = 'Молодість';
  } else if (age > 44 && age <= 65) {
    classification = 'Зрілість';
  } else if (age > 65 && age <= 75) {
    classification = 'Старість';
  } else if (age > 75 && age <= 90) {
    classification = 'Довголіття';
  } else if (age > 90 && age <= 122) {
    classification = 'Рекорд';
  } else {
    classification = null;
  }
  return classification;
}

console.log(
  'Завдання 6. ageClassification(n) використовує читабельний if/else.'
);
console.log(ageClassification(0));
console.log(ageClassification(24));
console.log(ageClassification('24'));
console.log(ageClassification(24.01));
console.log(ageClassification(122));
console.log(ageClassification(122.01));
console.log('==========');

/*
 * Контрольні приклади. Кожна перевірка має надрукувати true:
 * ageClassification(0) === 'Дитинство'
 * ageClassification(24) === 'Дитинство'
 * ageClassification(24.01) === 'Молодість'
 * ageClassification(122) === 'Рекорд'
 * ageClassification(122.01) === null
 */

/*
 * Завдання 7. oddFn(n) повертає непарні числа 1..n через while.
 * Для від'ємного або нечислового n повертається [].
 */

function oddFn(n) {
  let result = [];
  let i = 0;
  if (typeof n !== 'number' || n < 0 || !Number.isFinite(n)) {
    return result;
  }
  while (i <= n) {
    if (i % 2 != 0) {
      result.push(i);
    }
    i++;
  }
  return result;
}

console.log('Завдання 7. oddFn(n) повертає непарні числа 1..n через while.');
console.log(oddFn(10));
console.log(oddFn(15));
console.log(oddFn('test'));
console.log('==========');

/*
 * Завдання 8. mainFunc(a, b, cb) перевіряє тип cb; якщо це не функція,
 * повертає false, інакше повертає cb(a, b). Додати cbRandom, cbPow, cbAdd.
 * Приклади: mainFunc(2, 5, cbPow) → 32; mainFunc(2, 5, cbAdd) → 7.
 */

// TODO: callbacks

function mainFunc(a, b, cb) {
  if (typeof cb === 'function') {
    let result = cb(a, b);
    console.log(result);
    return result;
  } else {
    return false;
  }
}

function cbPow(a, b) {
  return a ** b;
}
function cbAdd(a, b) {
  return a + b;
}
function cbRandom(a, b) {
  return Math.floor(Math.random() * (b - a + 1) + a);
}

console.log('Завдання 8. mainFunc(a, b, cb)');
mainFunc(2, 5, cbPow);
mainFunc(2, 5, cbAdd);
mainFunc(2, 5, cbRandom);
console.log(mainFunc(2, 5, null));
console.log('==========');
