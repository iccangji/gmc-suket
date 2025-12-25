import { useState } from 'react';
import TextInput from './TextInput';
import { SearchIcon } from 'lucide-react';
import { Input } from './ui/input';

export default function Search({ onSearch, value, placeholder, className = '' }) {
    const [searchTerm, setSearchTerm] = useState(value || '');

    const handleSearch = (e) => {
        setSearchTerm(e.target.value);
    };

    return (
        <div className={`relative ${className || 'w-1/2 md:w-1/5 md:mr-4'}`}>
            <Input
                onKeyDown={(e) => e.key === 'Enter' && onSearch(searchTerm)}
                type="text"
                value={searchTerm}
                onChange={handleSearch}
                placeholder={placeholder}
            />
            <SearchIcon className="absolute right-3 top-1/2 h-4 w-4 transform -translate-y-1/2 text-muted-foreground" />
        </div>
    );
};