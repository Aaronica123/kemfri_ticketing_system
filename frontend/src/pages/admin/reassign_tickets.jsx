import { useState } from "react";

export default function Reassign_admin_tickets({ click }) {
    const [open, setOpen] = useState(true);

    const handle = () => {
        setOpen(!open);
        click();
    };

    return (
        <>
            {/* backdrop */}
            <div
                onClick={handle}
                style={{
                    position: "fixed",
                    inset: 0,
                    zIndex: 1,
                    backdropFilter: "blur(5px)",
                    background: "rgba(0,0,0,0.15)",
                    opacity: open ? 1 : 0,
                    pointerEvents: open ? "auto" : "none",
                }}
            />

            {/* left panel */}
            <div
                style={{
                    position: "fixed",
                    top: 0,
                    right: 0,
                    bottom: 0,
                    width: "100px",
                    zIndex: 2,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "flex-end", // children go to the left
                    background: "rgba(26, 247, 44, 0.9)",
                    backdropFilter: "blur(10px)",
                    transform: open ? "translateX(0)" : "translateX(-100%)",
                    transition: "transform 300ms ease-in-out",
                }}
            >
                <button type="button" onClick={handle}>
                    Click
                </button>
            </div>
        </>
    );
}