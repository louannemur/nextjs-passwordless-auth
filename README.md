# Next.js Passwordless Authentication

A production-ready Next.js 15 template with **completely passwordless** authentication using magic link email codes. No passwords, no complexity—just secure, modern authentication.

## Features

- ✅ **Passwordless Authentication** - 6-digit email codes with 15-minute expiration
- ✅ **Email Verification** - Token-based email verification for new accounts
- ✅ **JWT Sessions** - Secure token-based authentication (7d or 30d expiration)
- ✅ **Role-Based Access Control** - Built-in USER and ADMIN roles
- ✅ **User Profiles** - Profile editor with bio, website, and profile photo
- ✅ **Email Integration** - Resend for reliable email delivery
- ✅ **Modern Stack** - Next.js 15, TypeScript, Prisma, Tailwind CSS
- ✅ **Production Ready** - Secure, tested, and ready to deploy

## Quick Start

```bash
# Clone the repository
git clone https://github.com/yourusername/nextjs-passwordless-auth.git
cd nextjs-passwordless-auth

# Install dependencies
npm install

# Copy environment variables
cp .env.example .env.local

# Set up your database and update .env.local with your DATABASE_URL

# Run database migrations
npm run prisma:migrate

# Start the development server
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000) to see your app!

## Tech Stack

- **Framework:** [Next.js 15](https://nextjs.org/) (App Router)
- **Language:** [TypeScript](https://www.typescriptlang.org/)
- **Database:** [PostgreSQL](https://www.postgresql.org/) + [Prisma ORM](https://www.prisma.io/)
- **Email:** [Resend](https://resend.com/)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/)
- **Authentication:** JWT ([jsonwebtoken](https://github.com/auth0/node-jsonwebtoken))
- **Validation:** [Zod](https://zod.dev/)

## How It Works

### Registration Flow
1. User enters email and display name
2. System creates account and sends verification email
3. User clicks verification link
4. Email is verified → ready to login

### Login Flow
1. User enters email address
2. System generates 6-digit code (expires in 15 min)
3. Code is sent to user's email
4. User enters code (or clicks magic link)
5. System verifies code → issues JWT token
6. User is logged in

## Environment Variables

See `.env.example` for all required variables. Key ones:

- `DATABASE_URL` - PostgreSQL connection string
- `JWT_SECRET` - Secret key for signing JWT tokens (use `openssl rand -base64 32`)
- `RESEND_API_KEY` - Get from [resend.com/api-keys](https://resend.com/api-keys)
- `NEXT_PUBLIC_APP_URL` - Your app's URL
- `FROM_EMAIL` - Verified sending email address

## Development

```bash
# Run development server
npm run dev

# Run database migrations
npm run prisma:migrate

# Open Prisma Studio (database GUI)
npm run prisma:studio

# Build for production
npm run build
```

## Deployment

Deploy to Vercel in minutes:

1. Push code to GitHub
2. Import repository in [Vercel](https://vercel.com)
3. Add environment variables
4. Deploy!

For database, use [Neon](https://neon.tech) or [Supabase](https://supabase.com).

See `SETUP.md` for detailed instructions.

## Customization

### Add New Roles
1. Update `UserRole` enum in `prisma/schema.prisma`
2. Run `npm run prisma:migrate`
3. Update `AuthGuard` allowedRoles

### Customize Emails
Edit templates in `src/lib/email.ts`

### Add Profile Fields
1. Add to `User` model in schema
2. Run migration
3. Update profile page

## License

MIT License - see LICENSE file for details.

---

Built with ❤️ using Next.js and TypeScript
