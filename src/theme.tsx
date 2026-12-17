/* eslint-disable */
// Stretch Pill Toggle — Originkit

// Delivered by Originkit · stack: nextjs
"use client";

// Delivered by Originkit · stack: framer
// Paste into a Framer code component. Property controls included.
import * as React from "react"
import { useLayoutEffect, useRef, useState } from "react"
/** Tuning values. Stripped at publish; the tuned values are baked in here. */
const ADVANCED_DEFAULTS = {
    trackHeight: 45,
    knobWidth: 57,
    knobInset: 38,
    travelMs: 200,
    colorMs: 300,
    stretchLead: 70,
    knobEdgeOn: "#466EB0",
    knobEdgeOff: "#9EA3AA",
    edgeWidth: 2,
    trackShadow: 9,
    knobShadow: 15,
    innerShade: 14,
    loopMs: 9140,
    resumeMs: 2500,
    grain: 0,
    vignette: 0,
}

/** Placement: moves the toggle inside its frame, as a share of the frame. */
const DEFAULT_PLACEMENT = { x: 0, y: 0 }

/** Style → Glass group. The knob turns to liquid glass, after the iOS 26 switch. */
const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v)
const px = (n: number) => `${n}px`

function makeBezier(x1: number, y1: number, x2: number, y2: number) {
    const sample = (u: number, a: number, b: number) =>
        3 * a * u * (1 - u) * (1 - u) + 3 * b * u * u * (1 - u) + u * u * u
    const deriv = (u: number, a: number, b: number) =>
        3 * a * (1 - u) * (1 - u) + 6 * (b - a) * u * (1 - u) + 3 * (1 - b) * u * u
    return (t: number) => {
        if (t <= 0) return 0
        if (t >= 1) return 1
        let u = t
        for (let i = 0; i < 8; i++) {
            const d = deriv(u, x1, x2)
            if (Math.abs(d) < 1e-6) break
            u = clamp01(u - (sample(u, x1, x2) - t) / d)
        }
        return sample(u, y1, y2)
    }
}
const EASE = makeBezier(0.45, 0, 0.55, 1)

const colorCache = new Map<string, number[]>()
function parseColor(input: any): number[] {
    const key = String(input ?? "")
    const hit = colorCache.get(key)
    if (hit) return hit
    let s = key.trim()
    const v = s.match(/^var\([^,]+,\s*(.+)\)$/)
    if (v) s = v[1].trim()
    let out = [0, 0, 0, 1]
    if (s[0] === "#") {
        let h = s.slice(1)
        if (h.length === 3 || h.length === 4) h = h.split("").map((ch) => ch + ch).join("")
        const n = parseInt(h.slice(0, 6), 16) || 0
        const a = h.length === 8 ? parseInt(h.slice(6, 8), 16) / 255 : 1
        out = [(n >> 16) & 255, (n >> 8) & 255, n & 255, a]
    } else {
        const m = s.match(/rgba?\(([^)]+)\)/)
        if (m) {
            const p = m[1].split(/[\s,\/]+/).filter(Boolean).map(parseFloat)
            out = [p[0] || 0, p[1] || 0, p[2] || 0, p[3] ?? 1]
        }
    }
    if (colorCache.size > 200) colorCache.clear()
    colorCache.set(key, out)
    return out
}
function mixColor(a: any, b: any, t: number) {
    const A = parseColor(a)
    const B = parseColor(b)
    const k = clamp01(t)
    const r = Math.round(A[0] + (B[0] - A[0]) * k)
    const g = Math.round(A[1] + (B[1] - A[1]) * k)
    const bl = Math.round(A[2] + (B[2] - A[2]) * k)
    const al = A[3] + (B[3] - A[3]) * k
    return `rgba(${r},${g},${bl},${al.toFixed(3)})`
}
function rgbaOf(c: any, alpha: number) {
    const C = parseColor(c)
    return `rgba(${C[0]},${C[1]},${C[2]},${(C[3] * alpha).toFixed(3)})`
}

function evalTween(tw: any, now: number) {
    if (tw.dur <= 0) return tw.to
    const t = clamp01((now - tw.start) / tw.dur)
    return tw.from + (tw.to - tw.from) * EASE(t)
}

// Knob edges: plain = both edges on one ease-in-out; stretch = leading edge
// runs ahead (ease-out), trailing edge follows late (ease-in).
function evalMove(m: any, now: number, stretch: number, leadFrac: number) {
    const t = m.dur <= 0 ? 1 : clamp01((now - m.start) / m.dur)
    const e = EASE(t)
    const k = m.stretchy ? clamp01(stretch) : 0
    const a = Math.min(1, Math.max(0.3, leadFrac))
    const uL = clamp01(t / a)
    const lead = 1 - (1 - uL) * (1 - uL)
    const uT = clamp01((t - (1 - a)) / a)
    const trail = uT * uT
    const lw = e + (lead - e) * k
    const tw = e + (trail - e) * k
    const d = m.to - m.from
    if (d >= 0) return { pL: m.from + d * tw, pR: m.from + d * lw }
    return { pL: m.from + d * lw, pR: m.from + d * tw }
}

function makeState(stretchy: boolean) {
    return {
        on: true,
        stretchy,
        move: { from: 1, to: 1, start: 0, dur: 0, stretchy: false },
        col: { from: 1, to: 1, start: 0, dur: 0 },
        clock: 0,
        pausedUntil: 0,
        last: { pL: 1, pR: 1, c: 1 },
    }
}

function durations(live: any, reduced: boolean) {
    if (reduced) return { travel: 0, color: 0 }
    const rate = Math.max(0, live.speed) / 50
    const tr = rate > 0 ? Math.max(0.2, rate) : 1
    const adv = live.adv
    return {
        travel: Math.max(0, adv.travelMs) / tr,
        color: Math.max(0, adv.colorMs) / tr,
    }
}

function doToggle(s: any, on: boolean, now: number, d: any) {
    if (s.on === on) return
    s.on = on
    const cur = (s.last.pL + s.last.pR) / 2
    s.move = { from: cur, to: on ? 1 : 0, start: now, dur: d.travel, stretchy: s.stretchy }
    s.col = { from: s.last.c, to: on ? 1 : 0, start: now, dur: d.color }
}


function geometry(W: number, adv: any) {
    const H = (W * adv.trackHeight) / 100
    const inset = (W * adv.knobInset) / 1000
    const kw = Math.min(W - 2 * inset, (W * adv.knobWidth) / 100)
    const kh = Math.max(4, H - 2 * inset)
    const travel = Math.max(0, W - 2 * inset - kw)
    return { H, inset, kw, kh, travel }
}

function layout(W: number, adv: any, live: any, v: any) {
    const { H, inset, kw, kh, travel } = geometry(W, adv)
    let L = inset + travel * v.pL
    let R = inset + kw + travel * v.pR
    const lo = inset * 0.35
    const hi = W - inset * 0.35
    L = Math.max(lo, L)
    R = Math.min(hi, R)
    if (R - L < kh) R = L + kh
    const c = v.c
    const sc = W / 600
    const edge = Math.max(1, adv.edgeWidth * sc)
    return {
        // The knob box as numbers, for the glass lens.
        kn: { L, R, top: inset, kh, H, W },
        stage: {
            // Placement: relative left/top % resolve against the frame, so the toggle moves by a
            // share of the frame's width / height; the background stays put.
            position: "relative",
            left: `${live.placement.x}%`,
            top: `${live.placement.y}%`,
            width: px(W),
            height: px(H),
            flexShrink: 0,
        },
        track: {
            position: "absolute",
            left: "0px",
            top: "0px",
            width: px(W),
            height: px(H),
            borderRadius: px(H / 2),
            background: mixColor(live.offColor, live.onColor, c),
            boxShadow: [
                `0 ${0.043 * W}px ${0.087 * W}px rgba(0,0,0,${(adv.trackShadow / 100).toFixed(3)})`,
                `inset ${0.012 * W}px ${0.014 * W}px ${0.026 * W}px rgba(0,0,0,${((adv.innerShade / 100) * (1 - c)).toFixed(3)})`,
                `inset 0 0 0 ${edge}px ${rgbaOf(adv.knobEdgeOn, 0.5 * c)}`,
            ].join(", "),
            cursor: "pointer",
            // The glass knob can be dragged sideways; vertical swipes still scroll the page.
            touchAction: "pan-y",
        },
        knob: {
            position: "absolute",
            left: px(L),
            top: px(inset),
            width: px(R - L),
            height: px(kh),
            borderRadius: px(kh / 2),
            boxSizing: "border-box",
            background: live.knobColor,
            border: `${edge}px solid ${mixColor(adv.knobEdgeOff, adv.knobEdgeOn, c)}`,
            boxShadow: `${-0.006 * W}px ${0.009 * W}px ${0.023 * W}px rgba(0,0,0,${(adv.knobShadow / 100).toFixed(3)})`,
            pointerEvents: "none",
        },
    }
}

import { createRoot } from 'react-dom/client'

const config = {
    placement: DEFAULT_PLACEMENT, adv: ADVANCED_DEFAULTS, speed: 36,
    onColor: '#15857e', offColor: '#536381', knobColor: '#ffffff',
}

function ThemeSwitch() {
    const [light, setLight] = useState(document.documentElement.dataset.theme === 'light')
    const state = useRef(makeState(true))
    const [frame, setFrame] = useState(() => {
        const c = Number(light)
        return { c, pL:c, pR:c }
    })
    const initial = useRef(true)
    useLayoutEffect(() => {
        const s = state.current
        const duration = durations(config, initial.current || matchMedia('(prefers-reduced-motion: reduce)').matches)
        initial.current = false
        doToggle(s, light, performance.now(), duration)
        let id = 0
        function draw(time: number) {
            s.last = { ...evalMove(s.move, time, .85, .7), c: evalTween(s.col, time) }
            setFrame(s.last)
            if (time < Math.max(s.move.start + s.move.dur, s.col.start + s.col.dur))
                id = requestAnimationFrame(draw)
        }
        draw(performance.now())
        return () => cancelAnimationFrame(id)
    }, [light])

    function toggle() {
        const theme = light ? 'dark' : 'light'
        document.documentElement.dataset.theme = theme
        setLight(!light)
        try { localStorage.setItem('portfolio-theme', theme) } catch {}
    }

    const styles = layout(54, config.adv, config, frame)
    return <button type="button" role="switch" aria-checked={light} aria-label="Light mode"
        title={light ? 'Switch to dark mode' : 'Switch to light mode'} onClick={toggle}
        style={{position:'fixed', right:'max(1rem,env(safe-area-inset-right))', bottom:'max(1rem,env(safe-area-inset-bottom))',
            zIndex: 50, borderRadius: 32, border:'1px solid var(--line)', background:'var(--surface)',
            boxShadow:'0 5px 22px #0003', color:'var(--ink)', display:'flex', alignItems:'center',
            gap:7, padding:'8px 10px', minHeight:44, cursor:'pointer'}}>
        <svg width="18" height="18" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.7" fill="none" aria-hidden="true">
            {light ? <><circle cx="12" cy="12" r="5"/><path d="M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2"/></>
              : <path d="M21 14A9.3 9.3 0 0 1 10 3a9.3 9.3 0 1 0 11 11Z"/>}
        </svg>
        <span style={styles.stage}><span style={styles.track}/><span style={styles.knob}/></span>
    </button>
}

const host = document.createElement('div')
host.id = 'theme-control'
document.body.appendChild(host)
createRoot(host).render(<ThemeSwitch />)
