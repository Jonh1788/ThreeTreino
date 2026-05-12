import { useEffect } from "react"

const keys = {
    w: false,
    s: false,
    a: false,
    d: false
}

export function getKeys(){
    return keys
}

export function useKeyboard(){

    useEffect(() => {
        function handleKeyDown(event){
            const key = event.key.toLowerCase()

            if(key in keys){
                keys[key] = true
            }
        }

        function handleKeyUp(event){
            const key = event.key.toLowerCase()

            if(key in keys){
                keys[key] = false
            }
        }



        window.addEventListener('keydown', handleKeyDown)
        window.addEventListener('keyup', handleKeyUp)

        return () => {
            window.removeEventListener('keydown', handleKeyDown)
            window.removeEventListener('keyup', handleKeyUp)
        }

    }, [])
}