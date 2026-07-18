import React from 'react'
import { motion } from "framer-motion";
import { ArrowRight, GraduationCap, Play, Sparkles } from "lucide-react";
import { navItems, stats } from "@/lib/site-data";
import { Link } from 'react-router-dom';
import Button from './Button';

export default function Header() {
    return (
        <div className="relative isolate overflow-hidden pb-12 pt-5 sm:pb-16 sm:pt-6">
            <div className="container-shell">
                <header className="glass-panel flex items-center justify-between rounded-full px-4 py-3 sm:px-6">
                    <a href="#" className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-slate-950 text-white">
                            <GraduationCap className="h-5 w-5" />
                        </div>
                        <div>
                            <p className="font-[family-name:var(--font-display)] text-base font-semibold text-slate-950">CampusLaunch</p>
                            <p className="text-xs text-slate-500">Placement-ready student network</p>
                        </div>
                    </a>

                    <nav className="hidden items-center gap-7 text-sm text-slate-600 lg:flex">
                        {navItems.map((item) => (
                            <a key={item.label} href={item.href} className="transition hover:text-slate-950">
                                {item.label}
                            </a>
                        ))}
                    </nav>

                    <Link to="/login">
                        <Button className="inline-flex items-center gap-2 rounded-full bg-slate-950 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-800">
                            Login
                        </Button>
                    </Link>
                </header>
            </div>
        </div>
    )
}