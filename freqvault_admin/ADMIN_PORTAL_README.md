# Flight Data Admin Portal

A professional, secure admin portal for managing and encrypting flight data files before uploading to the user portal.

## Features

- 🔐 **Secure Authentication**: Login system with admin credentials
- 📁 **File Upload**: Intuitive drag-and-drop file selection
- 🛡️ **AES-256 Encryption**: Military-grade encryption for sensitive flight data
- 🎨 **Professional UI**: Modern, classy design with dark theme
- ⚡ **Real-time Feedback**: Toast notifications and loading states

## How to Run

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation & Setup

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Start Development Server**
   ```bash
   npm run dev
   ```

3. **Access the Portal**
   - Open your browser and go to `http://localhost:8080`
   - The admin portal will load automatically

## Usage Instructions

### Login
- **Username**: `admin`
- **Password**: `admin`
- Click "Access Portal" to authenticate

### File Upload & Encryption

1. **Select File**:
   - Click the upload area or drag and drop a file
   - Supported formats: TXT, PDF, DOC, DOCX, JSON, XML

2. **Encrypt & Upload**:
   - Click "Encrypt & Upload File" button
   - Enter a strong encryption key when prompted
   - The system uses AES-256 encryption
   - File will be encrypted and downloaded as `.enc` file

### Security Features

- **AES-256 Encryption**: Industry-standard encryption algorithm
- **Secure Key Management**: User-provided encryption keys
- **File Validation**: Type and size verification
- **Session Management**: Secure login/logout functionality

## Technical Stack

- **Frontend**: React 18 with TypeScript
- **Styling**: Tailwind CSS with custom design system
- **UI Components**: Radix UI primitives
- **Encryption**: CryptoJS (AES-256)
- **Routing**: React Router DOM
- **Build Tool**: Vite
- **State Management**: React Context

## Security Notes

- Encryption keys are not stored and must be provided for each file
- Files are encrypted client-side before any network transmission
- Authentication is session-based with localStorage persistence
- All sensitive data handling follows security best practices

## Production Deployment

For production deployment:

1. **Build the application**:
   ```bash
   npm run build
   ```

2. **Deploy the `dist` folder** to your web server

3. **Configure HTTPS** for secure transmission

4. **Set up proper authentication** (replace hardcoded credentials)

## Customization

The design system is fully customizable through:
- `src/index.css` - Color tokens and design variables
- `tailwind.config.ts` - Tailwind configuration
- Component variants in `src/components/ui/`

## Support

This portal provides a secure, professional interface for flight data management with enterprise-grade encryption capabilities.