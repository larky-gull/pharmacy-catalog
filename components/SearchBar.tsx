// تعريف نوع البيانات لضمان دقة استقبال دالة البحث
interface SearchBarProps {
  onSearch: (value: string) => void;
}

export const SearchBar = ({ onSearch }: SearchBarProps) => {
  return (
    <div className="max-w-6xl mx-auto mb-10">
      <div className="relative group">
        <input 
        type="text" 
        onChange={(e) => onSearch(e.target.value)}
        placeholder="ابحث عن دواء بالاسم أو المادة الفعالة..." 
        className="w-full p-4 pr-12 rounded-2xl border border-gray-200 shadow-sm 
                   focus:ring-2 focus:ring-blue-500 outline-none 
                   transition-all text-right bg-white 
                   /* الكود الجديد لتغميق النص */
                   placeholder:text-gray-500 placeholder:opacity-100" 
        />
        <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400">
          🔍
        </span>
      </div>
    </div>
  );
};