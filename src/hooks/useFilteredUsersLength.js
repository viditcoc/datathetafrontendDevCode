import { useEffect } from "react";

export function useFilteredUsersLength(users, selectedLocation, setFilteredUsers) {
  useEffect(() => {
    if (selectedLocation && users.length) {
      const filtered = users.filter(user =>
        user.locations.split("|").includes(selectedLocation.id)
      );
      setFilteredUsers(filtered);
    }
  }, [selectedLocation, users, setFilteredUsers]);
}
