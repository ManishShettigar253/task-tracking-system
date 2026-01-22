import { Search } from 'carbon-components-react';
import React from 'react';

interface SearchBarProps {
  onSearch: (query: string) => void;
}

const SearchBar: React.FC<SearchBarProps> = ({ onSearch }) => {
  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    onSearch(event.target.value);
  };

  return (
    <div style={{ width: '100%' }}>
      <Search
        id="search-unique-id"
        labelText="Search Tasks"
        placeholder="Search Tasks"
        onChange={handleChange}
      />
    </div>
  );
};

export default SearchBar;
