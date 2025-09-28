# TSOA Express Todo - Experiment

This is just an experiment project demonstrating a TypeScript Express application with TSOA and Todo CRUD operations.

## How to Run

### Prerequisites
- Node.js installed on your system

### Installation
```bash
npm install
```

### Data Setup
If the data file is not found, create the data folder and todo.json file:
```bash
mkdir -p data
echo "[]" > data/todo.json
```

### Development
```bash
# Run in development mode
npm run dev

# Run in development mode with auto-restart
npm run dev:watch
```

### Production
```bash
# Build the application
npm run build

# Start the built application
npm start
```

The application will be available at `http://localhost:3000`