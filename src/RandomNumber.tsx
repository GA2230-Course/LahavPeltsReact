import React from 'react';

function RandomNumber() {
    const randomNumber = Math.random();
    const message = randomNumber < 0.5 ? 'small' : 'big';

    return (
        <div>
            <p>{randomNumber.toFixed(2)}</p>
            <p>It is {message} than 0.5 </p>
        </div>
    );
};

export default RandomNumber;