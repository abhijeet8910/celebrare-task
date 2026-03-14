interface Props {
  value: string
  onChange: (value: string) => void
}

const SearchBar = ({ value, onChange }: Props) => {

  return (
    <input
      type="text"
      placeholder="Search by author..."
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="w-full p-3 border rounded-2xl mb-6"
    />
  )
}

export default SearchBar