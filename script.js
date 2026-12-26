function delayedPromise(value, delay) {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(value);
        }, delay);
    });
}

const promises = [
    delayedPromise('Перший', 1000),
    delayedPromise('Другий', 2000),
    delayedPromise('Третій', 1500),
    delayedPromise('Четвертий', 500),
    delayedPromise('П\'ятий', 3000),
];


Promise.all(promises)
    .then((results) => {
        console.log('Завдання 1: усі проміси виконано. Результати:');
        console.log(results);
        results.forEach((value, index) => {
            console.log(`  ${index + 1}) ${value}`);
        });
    })
    .catch((error) => {
        console.error('Завдання 1: сталася помилка:', error);
    });

function randomDelay(value) {
    const delay = Math.floor(Math.random() * (5000 - 1000 + 1)) + 1000;
    console.log(`  "${value}" стартує із затримкою ${delay} мс`);

    return new Promise((resolve) => {
        setTimeout(() => {
            resolve({ value, delay });
        }, delay);
    });
}

const racers = [
    randomDelay('Червоний'),
    randomDelay('Синій'),
    randomDelay('Зелений'),
    randomDelay('Жовтий'),
    randomDelay('Фіолетовий'),
];


Promise.race(racers)
    .then((winner) => {
        console.log(
            `Завдання 2: найшвидший проміс — "${winner.value}" ` +
            `(затримка ${winner.delay} мс)`
        );
    })
    .catch((error) => {
        console.error('Завдання 2: сталася помилка:', error);
    });
