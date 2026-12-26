console.log('Домашнє завдання 15');

/*
 * Завдання 1. Створити userObj з полями firstName, lastName та age.
 * Перевірка: console.log(userObj)
 */

// TODO: userObj
const userObj = {
  firstName: 'Bob',
  lastName: 'White',
  age: 30,
};
console.log(userObj);

/*
 * Завдання 2. Додати userObj.fullName(), що повертає ім'я та прізвище через пробіл.
 * Очікувано: userObj.fullName() === 'John Smith'
 */

function fullName(userObj) {
  return userObj.firstName + ' ' + userObj.lastName;
}

console.log(fullName(userObj));

/*
 * Завдання 3. defUpperStr(str) повертає рядок у верхньому регістрі.
 * Без аргументу повертається 'DEFAULT TEXT'. Не використовувати if.
 */

function defUpperStr(str = 'DEFAULT TEXT') {
  return str.toUpperCase();
}

console.log(defUpperStr(userObj.firstName));
console.log(defUpperStr());

/*
 * Завдання 4. evenFn(n) повертає парні числа 1..n через for.
 * Для від'ємного або нечислового n повертається [].
 * Очікувано: evenFn(10) → [2, 4, 6, 8, 10]
 */

// TODO: evenFn
function evenFn(n) {
  let result = [];

  for (let i = 1; i <= n; i++) {
    if (i % 2 === 0) {
      result.push(i);
    }
  }

  return result;
}
console.log(evenFn(10));

/*
 * Завдання 5. weekFn(n) використовує switch для числових цілих днів 1..7.
 * Для дробу, рядка або числа поза межами повертається null.
 */

// TODO: weekFn
function weekFn(n) {
  let day;
  switch (n) {
    case 1:
      day = 'Monday';
      break;
    case 2:
      day = 'Tuesday';
      break;
    case 3:
      day = 'Wednesday';
      break;
    case 4:
      day = 'Thursday';
      break;
    case 5:
      day = 'Friday';
      break;
    case 6:
      day = 'Saturday';
      break;
    case 7:
      day = 'Sunday';
      break;

    default:
      day = null;
      break;
  }
  return day;
}

console.log(weekFn(8));

/*
 * Завдання 6. ageClassification(n) використовує читабельний if/else.
 * < 0 → null; 0..24 → 'Дитинство'; >24..44 → 'Молодість';
 * >44..65 → 'Зрілість'; >65..75 → 'Старість'; >75..90 → 'Довголіття';
 * >90..122 → 'Рекорд'; >122 → null.
 * Вкладені тернарні вирази не є вимогою.
 */

function ageClassification(age) {
  let classification;
  if (age >= 0 && age <= 24) {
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

console.log(ageClassification(24.01));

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
  while (i <= n) {
    if (i % 2 != 0) {
      result.push(i);
    }
    i++;
  }
  return result;
}

console.log(oddFn(12));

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

mainFunc(2, 5, cbPow);
mainFunc(2, 5, cbAdd);
mainFunc(2, 5, cbRandom);
mainFunc(2, 5, null);
