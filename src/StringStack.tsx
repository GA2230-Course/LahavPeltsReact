import React from "react";

interface StringStackProps {
items: string[];
}

function StringStack({items}: StringStackProps) {
    return (

        items.map((item: string) => (
            <li key={item}>{item}</li>
        )));
    }
export default StringStack;
