'use client';
import React, { useEffect, useRef, useState } from 'react';
import styled from 'styled-components';
import { ChevronDown } from './Icons';

const Root = styled.span`
  position: relative;
  display: inline-block;
`;

const Trigger = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 3px;
  padding: 0;
  border: 0;
  background: none;
  font: inherit;
  font-weight: 700;
  letter-spacing: inherit;
  color: var(--fx-fg);
  text-decoration: underline;
  text-decoration-thickness: 2px;
  text-underline-offset: 6px;

  svg { width: 0.5em; height: 0.5em; color: var(--fx-fg-3); transition: rotate 0.3s var(--fx-quart); }
  &[aria-expanded='true'] svg { rotate: 180deg; }
`;

const Menu = styled.ul`
  position: absolute;
  top: calc(100% + 12px);
  left: -12px;
  z-index: 40;
  min-width: 170px;
  max-height: 320px;
  overflow-y: auto;
  margin: 0;
  padding: 6px;
  list-style: none;
  border-radius: 18px;
  background: var(--fx-panel);
  box-shadow: inset 0 0 0 1px rgb(255 255 255 / .09), var(--fx-panel-shadow);
  -webkit-backdrop-filter: blur(24px) saturate(1.6);
  backdrop-filter: blur(24px) saturate(1.6);
  font-size: 15px;
  font-weight: 560;
  letter-spacing: 0;
  scrollbar-width: thin;
`;

const Item = styled.li<{ $active: boolean }>`
  padding: 9px 12px;
  border-radius: 12px;
  cursor: pointer;
  color: ${({ $active }) => ($active ? '#fff' : 'rgb(255 255 255 / .72)')};
  background: ${({ $active }) => ($active ? 'rgb(255 255 255 / .12)' : 'transparent')};
  transition: background-color 0.15s ease, color 0.15s ease;
  @media (hover: hover) { &:hover { background: rgb(255 255 255 / .1); color: #fff; } }
`;

interface Props<T extends string> {
  value: T;
  options: { value: T; label: string }[];
  onChange: (v: T) => void;
}

export default function Dropdown<T extends string>({ value, options, onChange }: Props<T>) {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!open) return;
    const close = (e: Event) => {
      if (e instanceof KeyboardEvent ? e.key === 'Escape' : !root.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('pointerdown', close);
    document.addEventListener('keydown', close);
    return () => {
      document.removeEventListener('pointerdown', close);
      document.removeEventListener('keydown', close);
    };
  }, [open]);

  return (
    <Root ref={root}>
      <Trigger type="button" aria-haspopup="listbox" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
        {options.find((o) => o.value === value)?.label ?? value}
        <ChevronDown />
      </Trigger>
      {open && (
        <Menu role="listbox">
          {options.map((o) => (
            <Item
              key={o.value}
              role="option"
              aria-selected={o.value === value}
              $active={o.value === value}
              onClick={() => {
                onChange(o.value);
                setOpen(false);
              }}
            >
              {o.label}
            </Item>
          ))}
        </Menu>
      )}
    </Root>
  );
}
