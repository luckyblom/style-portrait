export const metadata = {
  title: 'Style Portrait — Reform~Society',
  description: 'Pick a photographer. Get a Nano Banana prompt that reshoots your subject through their signature lens, lighting and grade.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ margin: 0 }}>{children}</body>
    </html>
  )
}
