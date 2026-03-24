import { useEffect, useRef } from 'react';
import './dialog.style.css';

export function Dialog ({isOpen, onClose}) {
    //não devemos busca no DOM desse jeito!
    //const dialog = document.querySelector('dialog')

    const dialogRef = useRef(null)

    useEffect(() => {
        console.log('Deveriamos mostrar a modal? ', isOpen)
        if(isOpen) {
            openDialog()
        } else {
            closeDialog()
        }

    }, [isOpen])

    const openDialog =  () => {
        dialogRef.current.showModal()
    }

    const closeDialog =  () => {
        dialogRef.current.close()
    }

    return (
        <>
            <dialog ref={dialogRef}>
                <button onClick={onClose}>X</button>
                <p>This is dialog</p>
            </dialog>
        </>
    )
}