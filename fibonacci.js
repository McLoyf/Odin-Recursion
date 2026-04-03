function fibs(n) {
    const output = [0, 1];
    let a = 0;
    let b = 1;
    let temp;

    for (let i = 2; i <= n; i++) {
        temp = a + b;
        a = b;
        b = temp;

        output.push(temp);
    }
    
    return output;
}

function fibsRec(n)
{
    if (n < 2) {
        return n;
    } else {
        return fibsRec(n - 1) + fibsRec(n - 2);
    }
}

console.log(fibsRec(8));

// Excepted output for 8th fibonacci number:
// [0, 1, 1, 2, 3, 5, 8, 13]