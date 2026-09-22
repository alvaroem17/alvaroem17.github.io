<script setup lang="ts">
import { socialLinks } from '../../config/social'

const links = socialLinks

const codes: Record<string, string> = {
  Instagram: 'IG',
  Facebook: 'FB',
  LinkedIn: 'IN',
  Twitter: 'X',
  GitHub: 'GH',
}

function code(name: string) {
  return codes[name] ?? name.slice(0, 2).toUpperCase()
}
</script>

<template>
  <ul class="social-links">
    <li v-for="link in links" :key="link.name">
      <a :href="link.url" class="social-link clip-notch" target="_blank" rel="noopener noreferrer">
        <span class="social-code mono">{{ code(link.name) }}</span>
        <span class="social-diamond" aria-hidden="true"></span>
        <span class="social-name">{{ link.name }}</span>
      </a>
    </li>
  </ul>
</template>

<style scoped>
  .social-links {
    display: flex;
    flex-wrap: wrap;
    gap: var(--space-xs);
    list-style: none;
    padding: 0;
    margin: 0;
  }

  .social-link {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    padding: 0.4rem var(--space-sm);
    border: 1px solid var(--color-border-hi);
    background: var(--color-surface);
    color: var(--color-ink-dim);
    position: relative;
    transition: color 0.2s ease, border-color 0.2s ease, background 0.2s ease, transform 0.2s ease, box-shadow 0.2s ease;
  }

  .social-link::after {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 2px;
    background: linear-gradient(90deg, var(--color-cyan), var(--color-sees));
    opacity: 0;
    transition: opacity 0.2s ease;
  }

  .social-diamond {
    width: 4px;
    height: 4px;
    background: currentColor;
    transform: rotate(45deg);
    flex-shrink: 0;
  }

  .social-code {
    color: var(--color-cyan);
    font-size: 0.66rem;
  }

  .social-name {
    font-family: var(--font-display);
    text-transform: uppercase;
    font-weight: 500;
    letter-spacing: 0.14em;
    font-size: 0.78rem;
  }

  .social-link:hover {
    color: var(--color-ice);
    border-color: var(--color-cyan);
    background: linear-gradient(120deg, var(--color-cyan-dim), var(--color-glass));
    transform: translateY(-2px);
    box-shadow: 0 6px 18px var(--color-cyan-dim), 2px 2px 0 var(--color-sees);
  }

  .social-link:hover::after {
    opacity: 1;
  }
</style>