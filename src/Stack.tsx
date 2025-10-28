import React from "react";

interface StackProps {
children: React.ReactNode;
}

function Stack(props: StackProps) {
return ( <ul>
{React.Children.map(props.children, (child, index) =>
 ( <li key={index}>{child}</li>))} </ul>);
}

export default Stack;
