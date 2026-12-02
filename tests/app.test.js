import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { JSDOM } from 'jsdom';

const html = readFileSync(
    new URL('../index.html', import.meta.url),
    'utf-8'
);

const dom = new JSDOM(html);
const document = dom.window.document;

describe('Indian Cricket Website Tests', () => {

    it('Website title should exist', () => {
        expect(document.title.trim().length)
            .toBeGreaterThan(0);
    });

    it('Navigation bar should exist', () => {
        expect(document.querySelector('nav'))
            .not.toBeNull();
    });

    it('Main heading should exist', () => {
        expect(document.querySelector('h1'))
            .not.toBeNull();
    });

    it('Website should contain content sections', () => {
        expect(document.querySelectorAll('section').length)
            .toBeGreaterThan(0);
    });

    it('Footer should exist', () => {
        expect(document.querySelector('footer'))
            .not.toBeNull();
    });

    it('Website should contain cricket content', () => {
        expect(document.body.textContent.toLowerCase())
            .toContain('cricket');
    });

});