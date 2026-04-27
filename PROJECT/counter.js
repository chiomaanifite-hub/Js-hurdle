let count = 0;

document.getElementById('increaseButton').addEventListener('click', () => {
    count += 1;
    document.getElementById('textLabel').innerText = count;
});

document.getElementById('decreaseButton').addEventListener('click', () => {
    count -= 1;
    document.getElementById('textLabel').innerText = count;
});
