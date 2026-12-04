.PHONY: setup dev lint typecheck test eval smoke build audit

setup:
	npm ci

dev:
	npm run dev

lint:
	npm run lint

typecheck:
	npm run typecheck

test:
	npm test

eval:
	npm run eval

smoke:
	npm run smoke

build:
	npm run build

audit:
	npm audit --audit-level=high
