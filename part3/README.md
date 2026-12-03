# Country Finder Application

A React application that allows you to search and view information about countries using the REST Countries API.

## Features

- **Search Countries**: Type a country name to search
- **Smart Results Display**:
  - **More than 10 matches**: Shows a message prompting to refine search
  - **2-10 matches**: Displays a list of matching countries
  - **Exactly 1 match**: Shows detailed country information including:
    - Country name
    - Capital city
    - Area (in km²)
    - Languages spoken
    - Country flag

## Project Structure

```
src/
├── App.jsx                 # Main application component
├── App.css                 # Application styles
├── components/
│   ├── Filter.jsx         # Search input component
│   ├── CountryList.jsx    # List of countries component
│   └── CountryDetail.jsx  # Detailed country information component
├── main.jsx               # Entry point
└── index.css              # Global styles
```

## Running the Application

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Run linter
npm run lint
```

The application will be available at `http://localhost:5173/`

## API

The application uses the REST Countries API available at:
- https://studies.cs.helsinki.fi/restcountries/

## Technologies Used

- React 19
- Vite
- Fetch API
- CSS3

