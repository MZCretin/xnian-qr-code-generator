# QR Code Generator

Create a static QR code from text or a URL in your browser. Choose error correction and save a PNG or scalable SVG.

**[Try the live online demo](https://xnian.app/generators/qr-code-generator/?utm_source=github&utm_medium=referral&utm_campaign=qr_code_generator)**

## Run locally

Requires Node.js 24 and npm.

```sh
npm ci
npm run dev
```

Open http://localhost:4321/. Use `npm run build` to generate a static site in `dist/`.

## How to use the QR Code Generator

1. **Try it.** Enter the full link including https:// or paste plain text. Scan the preview before printing and keep its white margin.

## Frequently asked questions

### Can I change the destination later?

The data is stored directly in the code. Generate a new image to change the encoded text or link.

## License

[MIT](LICENSE). Third-party npm packages retain their own licenses.
