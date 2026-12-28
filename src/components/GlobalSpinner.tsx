import { useIsFetching, useIsMutating } from "@tanstack/react-query";
import { ClipLoader } from "react-spinners";

export default function GlobalSpinner() {

    const isFetching = useIsFetching();
    const isMutating = useIsMutating();

    if (isFetching === 0 && isMutating === 0) {
        return null;
    }

    return (
         <div style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100vw',
            height: '100vh',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            backgroundColor: 'rgba(255, 255, 255, 0.5)',
            zIndex: 9999
        }}>
            <ClipLoader color="#2563eb" size={96} />
        </div>
    );
}