/**
 * Counter Component - TypeScript Version
 * 
 * This is a class-based component converted from JavaScript to TypeScript.
 * 
 * Key TypeScript Changes:
 * 1. Added type annotations for state using an interface (CounterState)
 * 2. Specified generic types for Component class: Component<Props, State>
 * 3. Added explicit return type annotations for methods
 * 4. Used proper TypeScript syntax for class properties and methods
 */

import React, { Component } from 'react';

/**
 * Interface defining the shape of the component's state
 * 
 * Why define state types?
 * - Ensures state updates use correct property names and types
 * - Prevents typos in state property names (compile-time error instead of runtime)
 * - Provides autocomplete when accessing this.state
 * - Makes refactoring safer
 */
interface CounterState {
    // The 'count' property must be a number
    // TypeScript will error if we try to set it to a string, boolean, etc.
    count: number;
}

/**
 * Counter Component
 * 
 * Class component that maintains a count in state and provides an increment button.
 * 
 * Generic Type Parameters:
 * - First parameter ({}): Props type - empty object means no props expected
 * - Second parameter (CounterState): State type - defines the shape of this.state
 * 
 * Syntax: Component<PropsType, StateType>
 */
class Counter extends Component<{}, CounterState> {
    /**
     * Initialize state
     * 
     * TypeScript Change: Added explicit type annotation
     * The type CounterState ensures we initialize all required properties
     * and use correct types for each property
     */
    state: CounterState = {
        count: 0
    };

    /**
     * Increment method - increases count by 1
     * 
     * TypeScript Changes:
     * 1. Added explicit return type annotation (void - returns nothing)
     * 2. Arrow function syntax ensures 'this' is bound correctly
     * 
     * Why void return type?
     * - Documents that this method performs a side effect (state update)
     * - Prevents accidental use of return value
     * - Makes intent clear to other developers
     */
    increment = (): void => {
        // setState is type-safe: TypeScript ensures we only update valid state properties
        // with values of the correct type
        this.setState({ count: this.state.count + 1 });

        // TypeScript would error if we tried:
        // this.setState({ count: "invalid" }); // Error: Type 'string' not assignable to 'number'
        // this.setState({ invalidProp: 5 }); // Error: 'invalidProp' doesn't exist in CounterState
    };

    /**
     * Render method - displays the current count and increment button
     * 
     * TypeScript Change: Added explicit return type (JSX.Element)
     * This ensures the method always returns valid JSX
     * 
     * Note: The original code had a syntax error (missing parentheses after return)
     * This has been fixed in the TypeScript version
     */
    render(): React.JSX.Element {
        return (
            <div>
                {/* Display current count - TypeScript ensures count is always a number */}
                <p>Count: {this.state.count}</p>

                {/* Button to increment count - onClick handler is type-checked */}
                <button onClick={this.increment}>Increment</button>
            </div>
        );
    }
}

// Export the component as the default export
// This allows importing with: import Counter from './Counter'
export default Counter;
