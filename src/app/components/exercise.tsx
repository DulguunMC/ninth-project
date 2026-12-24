"use client"

import { Henny_Penny } from "next/font/google";
import { useState } from "react";

export type Student = {
name: string;
age: number;
isOnline: boolean;
skills: string;
github: string;
};
const [skills, setSkills] = useState([]);
const henry: Student ={
    age: 25, isOnline: true,
    name: "henry",
    skills: "html, JS, react",
    github: "https:"
}