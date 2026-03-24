import { useState } from "react";

export function UseUndoRedo(initialValue:string){
    const [history, setHistory] = useState<string[]>([initialValue])
    const [pointer, setPointer] = useState<number>(0);

    const [currentText, setCurrentText] = useState<string>(initialValue);

    const onChangeText = (text:string) => {
        setCurrentText(text);

        if(text.endsWith(" ")){
            const newHistory = history.slice(0, pointer+1)
            newHistory.push(text)

            setHistory(newHistory);

            setPointer(newHistory.length - 1);
        }
    }

    const undo = () => {
        if(currentText !== history[pointer]){
            const newHistory = history.slice(0, pointer + 1);
            newHistory.push(currentText);
            setHistory(newHistory);
            setCurrentText(history[pointer]); 
        }else if (pointer>0){
            const newPointer = pointer -1;
            setPointer(newPointer);
            setCurrentText(history[newPointer]);
        }
    }

    const redo = () => {
        if(currentText !== history[pointer]){
            const newHistory = history.slice(0, pointer + 1);
            newHistory.push(currentText);
            setHistory(newHistory);
            setCurrentText(history[pointer]); 
        }else if (pointer < (history.length - 1)){
            const newPointer = pointer +1;
            setPointer(newPointer);
            setCurrentText(history[newPointer]); 
        }
    }

    return {
        currentText,
        onChangeText,
        undo, 
        redo,
        canUndo: pointer > 0,
        canRedo: pointer < history.length - 1
    } 
}