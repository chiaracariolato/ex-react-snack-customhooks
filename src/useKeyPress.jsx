import { useEffect, useState } from "react";

function useKeyPress(target) {
    const [isPressed, setIsPressed] = useState(false);

    useEffect(() => {
        const handleKeyDown = e => {
            if (e.key === target) setIsPressed(true)
        }

        const handleKeyUp = e => {
            if (e.key === target) setIsPressed(false)
        }
        window.addEventListener("keydown", handleKeyDown);
        window.addEventListener("keyup", handleKeyUp);

        return () => {
            window.removeEventListener("keydown", handleKeyDown);
            window.removeEventListener("keyup", handleKeyUp);
        }
    }, [])
    return isPressed
}

export default useKeyPress;