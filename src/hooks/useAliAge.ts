"use client";

import { useState, useEffect } from "react";
import { computeAgeFromBirth } from "@/data/portfolio";

export function useAliAge(): number {
  const [age, setAge] = useState<number>(21);

  useEffect(() => {
    setAge(computeAgeFromBirth(new Date()));
  }, []);

  return age;
}
