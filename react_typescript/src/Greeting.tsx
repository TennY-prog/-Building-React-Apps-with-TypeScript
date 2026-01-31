/**
 * Greeting Component - TypeScript Version
 * 
 * This is a functional component converted from JavaScript to TypeScript.
 * 
 * Key TypeScript Changes:
 * 1. Added explicit type annotation for props using an interface (GreetingProps)
 * 2. Specified the component's return type as JSX.Element (optional but recommended)
 * 3. Used React.FC (FunctionComponent) type for better type safety
 */

import React from 'react';

/**
 * Interface defining the shape of props for the Greeting component
 * 
 * Why use an interface?
 * - Provides compile-time type checking
 * - Enables IntelliSense/autocomplete in IDEs
 * - Documents the expected props for other developers
 * - Prevents runtime errors from incorrect prop types
 */
interface GreetingProps {
    // The 'name' prop must be a string
    // Using 'string' type ensures only text values can be passed
    name: string;
}

/**
 * Greeting Component
 * 
 * @param props - Object containing the component's props
 * @returns A div element displaying a personalized greeting
 * 
 * Alternative syntax options:
 * 1. Using React.FC: const Greeting: React.FC<GreetingProps> = ({ name }) => { ... }
 * 2. Inline type: const Greeting = ({ name }: { name: string }) => { ... }
 * 3. Current approach: Destructured props with type annotation (most explicit)
 */
const Greeting = ({ name }: GreetingProps): React.JSX.Element => {
    // The component returns JSX that displays "Hello, [name]!"
    // TypeScript ensures 'name' is always a string, preventing type errors
    return <div>Hello, {name}!</div>;
};

// Export the component as the default export
// This allows importing with: import Greeting from './Greeting'
export default Greeting;
