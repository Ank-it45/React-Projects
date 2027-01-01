
import { useState, useEffect } from "react";

function MyComponent() {
    // Store the current time in React state.
    // React does not automatically re-render just because real-world time changes.
    const [time, setTime] = useState(new Date());

    useEffect(() => {
        // SIDE EFFECT:
        // Start a timer to update the time every 1000ms (1 second).
        // We use useEffect because the timer is an external browser resource
        // and should not be created again on every component render.
        const interValid = setInterval(() => {
            // Get the latest system time and update React state.
            // This state update triggers a re-render.
            setTime(new Date());
        }, 1000);

        // CLEANUP:
        // Stop the timer when the component unmounts.
        // This prevents the interval from continuing unnecessarily.
        return () => {
            clearInterval(interValid);
        };
    }, []); // Empty dependency array: run setup on mount, not on every re-render.

    function formatTime() {
        // Extract hours, minutes, and seconds from the Date object.
        let hours = time.getHours();
        const minute = time.getMinutes();
        const second = time.getSeconds();

        // Determine AM or PM using the original 24-hour value.
        const meridiem = hours >= 12 ? "PM" : "AM";

        // Convert 24-hour format to 12-hour format.
        // The || 12 handles midnight (0) and noon (12).
        hours = hours % 12 || 12;

        // Return the formatted time as a readable string.
        return `${padZero(hours)}:${padZero(minute)}:${padZero(second)} ${meridiem}`;
    }

    function padZero(number) {
        // Add a leading zero to single-digit numbers.
        // Example: 5 becomes "05".
        return (number < 10 ? "0" : "") + number;
    }

    return (
        <>
            <div className="clock">
                {/* RENDERING:
                    React calls formatTime() during rendering.
                    When time state changes, React re-renders the component,
                    and the updated formatted time appears on the screen. */}
                <span>{formatTime()}</span>
            </div>
        </>
    );
}

export default MyComponent;


// Without setInterval(), the time would be initialized on the first render
// and would not keep updating automatically. Although real-world time continues
// advancing, React does not re-render just because time passes.
// Clicking the browser's refresh button would initialize the state with a new
// current time, but the clock would not continue ticking.

// Therefore, we use useEffect() to set up an interval that updates the time
// in React state every 1000ms (1 second). Each state update triggers a re-render,
// allowing the formatted clock to display the latest time.

// We can set the interval to less than or greater than 1000ms.
// However, 1000ms is suitable for a clock displaying whole seconds:
// a longer interval may skip displayed seconds, while a shorter interval
// causes extra updates that may not change the visible time.

// Cleanup: Clear the interval when the component unmounts to prevent
// the timer from continuing to run unnecessarily.