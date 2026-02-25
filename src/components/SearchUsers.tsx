import { useState, useEffect, useCallback } from "react";
import { searchUsers } from "../api/userApi";
import { Input } from "./ui/input";
import { Button } from "./ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Search, X, Loader2 } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "./ui/dialog";

interface User {
  _id: string;
  username: string;
  email: string;
  profilePic?: string;
  status?: string;
}

interface SearchUsersProps {
  onUserSelect?: (user: User) => void;
}

export function SearchUsers({ onUserSelect }: SearchUsersProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<User[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Debounced search function
  const performSearch = useCallback(async (searchQuery: string) => {
    if (searchQuery.trim().length < 2) {
      setResults([]);
      setError(null);
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      const data = await searchUsers(searchQuery);
      setResults(data.users);
    } catch (err: any) {
      setError(err.message || "Failed to search users");
      setResults([]);
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Debounce effect
  useEffect(() => {
    const timeoutId = setTimeout(() => {
      if (query) {
        performSearch(query);
      } else {
        setResults([]);
        setError(null);
      }
    }, 300); // 300ms debounce

    return () => clearTimeout(timeoutId);
  }, [query, performSearch]);

  const handleUserClick = (user: User) => {
    if (onUserSelect) {
      onUserSelect(user);
    }
    setIsOpen(false);
    setQuery("");
    setResults([]);
  };

  const clearSearch = () => {
    setQuery("");
    setResults([]);
    setError(null);
  };

  const getInitials = (username: string) => {
    return username.substring(0, 2).toUpperCase();
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" size="icon" className="relative">
          <Search className="h-5 w-5" />
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>Search Users</DialogTitle>
          <DialogDescription>
            Find and connect with other users by searching their username or
            email address.
          </DialogDescription>
        </DialogHeader>

        {/* Search Input */}
        <div className="relative mt-4">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
          <Input
            type="text"
            placeholder="Search by username or email..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="pl-10 pr-10 h-10"
            autoFocus
          />
          {query && (
            <button
              type="button"
              onClick={clearSearch}
              className="absolute right-2 top-1/2 -translate-y-1/2 rounded-sm p-1 hover:bg-accent transition-colors"
              aria-label="Clear search"
            >
              <X className="h-4 w-4 text-muted-foreground" />
            </button>
          )}
        </div>

        {/* Search Status Messages */}
        {query.length > 0 && query.length < 2 && (
          <p className="text-sm text-muted-foreground text-center py-4">
            Type at least 2 characters to search
          </p>
        )}

        {isLoading && (
          <div className="flex items-center justify-center py-8">
            <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
          </div>
        )}

        {error && (
          <div className="text-sm text-destructive text-center py-4">
            {error}
          </div>
        )}

        {/* Search Results */}
        {!isLoading && !error && results.length > 0 && (
          <div className="max-h-[400px] overflow-y-auto space-y-2">
            {results.map((user) => (
              <button
                key={user._id}
                onClick={() => handleUserClick(user)}
                className="w-full flex items-center gap-3 p-3 rounded-lg hover:bg-accent transition-colors"
              >
                <Avatar>
                  <AvatarImage src={user.profilePic} alt={user.username} />
                  <AvatarFallback>{getInitials(user.username)}</AvatarFallback>
                </Avatar>
                <div className="flex-1 text-left">
                  <p className="font-medium">{user.username}</p>
                  <p className="text-sm text-muted-foreground">{user.email}</p>
                </div>
                {user.status && (
                  <span
                    className={`h-2 w-2 rounded-full ${
                      user.status === "online" ? "bg-green-500" : "bg-gray-400"
                    }`}
                  />
                )}
              </button>
            ))}
          </div>
        )}

        {!isLoading && !error && query.length >= 2 && results.length === 0 && (
          <p className="text-sm text-muted-foreground text-center py-8">
            No users found matching "{query}"
          </p>
        )}
      </DialogContent>
    </Dialog>
  );
}
