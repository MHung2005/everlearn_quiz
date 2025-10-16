'use client';
import { useState } from 'react';
import { Label } from "@/components/ui/label";

export type MyQuestion = {
    question: string;
    options: string[];
    explanation: string;
    answer: string
}


export default function Question({question, options, explanation,answer, onAnswer} : MyQuestion & {onAnswer: () => void}) {
    
    return (
        <div>
            <form action="">
                <h3>{question}</h3>
                    {
                        options.map((option, index) => { 
                            return (
                                <div key = {index} style = {{display : "flex"}}>
                                    <input 
                                        type = "radio" 
                                        value = {option}
                                        name = {question}
                                        onChange = {() => {
                                        onAnswer();
                                        }}
                                    />
                                    <Label style = {{padding: 10}}>{option}</Label>
                                </div>
                            )
                    })
                }
            </form>

        </div>
    )
}