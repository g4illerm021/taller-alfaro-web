"use client";

import CountUp from "react-countup";
import { useInView } from "framer-motion";
import { useRef } from "react";

type Props = {
    end: number;
    suffix?: string;
    prefix?: string;
    duration?: number;
    className?: string;
};

export function Counter({
    end,
    suffix = "",
    prefix = "",
    duration = 2,
    className = "",
}: Props) {
    const ref = useRef<HTMLSpanElement>(null);
    const inView = useInView(ref, { once: true, margin: "-100px" });

    return (
        <span ref={ref} className={className}>
            {inView ? (
                <CountUp
                    start={0}
                    end={end}
                    duration={duration}
                    prefix={prefix}
                    suffix={suffix}
                />
            ) : (
                `${prefix}0${suffix}`
            )}
        </span>
    );
}