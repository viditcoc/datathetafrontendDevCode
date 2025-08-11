// src/components/common/CommonComponents.jsx
import React, { useState, useRef, useEffect } from "react";
import { ChevronDown, Check, ChevronRight } from "lucide-react";
import { useCombobox, useMultipleSelection, useSelect } from "downshift";

export function Title({ content }) {
  return <h1 className="text-blue-600 font-medium">{content}</h1>;
}

export function CommonButton({ label, onClick }) {
  return (
    <button
      onClick={onClick}
      className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg"
    >
      {label}
    </button>
  );
}

export function InputText({ value, onChange, className = "", ...props }) {
  const defaultClasses = "w-full p-2 rounded-none border border-gray-200";
  const combinedClasses = `${defaultClasses} ${className}`.trim();

  return (
    <input
      className={combinedClasses}
      onChange={onChange}
      value={value}
      {...props}
    />
  );
}

export function Textarea({ value, onChange, ...props }) {
  return (
    <textarea
      className="w-full p-2 bg-gray-50 rounded-none border border-gray-200"
      onChange={onChange}
      value={value}
      {...props}
    />
  );
}

export function FilterDropdown({ options, multiple, onChange, ...props }) {
  return (
    <>
      <div className="relative">
        <select
          multiple={multiple}
          className={`w-full p-1.5 px-3 text-sm text-white bg-[#171443] border border-gray-500 appearance-none ${
            props.disabled ? "opacity-40" : ""
          }`}
          onChange={onChange}
          disabled={props.disabled}
        >
          {options}
        </select>
        <ChevronDown className="w-4 h-4 absolute right-2 top-2 text-white pointer-events-none" />
      </div>
    </>
  );
}

// =======================================================================//

export function InputText2({ value, onChange, ...props }) {
  return (
    <input
      autoComplete="off"
      className={`w-full p-1.5 px-3 text-sm text-gray-500 border border-indigo-200 placeholder-indigo-200 font-normal ${
        !props.disabled ? "bg-white" : "bg-transparent"
      }`}
      onChange={onChange}
      value={value}
      {...props}
    />
  );
}

export function Button2({ value, onClick, addtionalClass, ...props }) {
  return (
    <button
      className={`${addtionalClass} bg-white p-1.5 px-3 text-sm bg-transparent text-gray-500 border border-indigo-200 placeholder-indigo-200 font-normal`}
      onClick={onClick}
      {...props}
    >
      {value}
    </button>
  );
}

export function ButtonOutline({ value, onClick, addtionalClass, ...props }) {
  return (
    <button
      className={` bg-transparent p-1.5 px-3 text-sm bg-transparent text-blue-500 border border-blue-500 font-normal ${addtionalClass}`}
      onClick={onClick}
      {...props}
    >
      {value}
    </button>
  );
}

export function CloseButton({ onClick }) {
  return (
    <button onClick={onClick} className="text-blue-600 text-2xl">
      <svg
        id="fi_2961937"
        height="28"
        viewBox="0 0 64 64"
        width="28"
        fill="blue"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path d="m4.59 59.41a2 2 0 0 0 2.83 0l24.58-24.58 24.59 24.58a2 2 0 0 0 2.83-2.83l-24.59-24.58 24.58-24.59a2 2 0 0 0 -2.83-2.83l-24.58 24.59-24.59-24.58a2 2 0 0 0 -2.82 2.82l24.58 24.59-24.58 24.59a2 2 0 0 0 0 2.82z"></path>
      </svg>
    </button>
  );
}

export function Textarea2({ value, onChange, ...props }) {
  return (
    <textarea
      className="w-full bg-white p-1.5 px-3 text-sm bg-transparent text-gray-500 border border-indigo-200 placeholder-indigo-200 font-normal"
      onChange={onChange}
      value={value}
      {...props}
    />
  );
}
export function FilterDropdown2({ options, onChange, value, ...props }) {
  return (
    <div className="relative">
      <select
        className={`w-full  p-1.5 px-3 text-sm text-gray-700 border border-indigo-200 appearance-none ${
          !props.disabled ? "bg-white" : "bg-transparent"
        }`}
        onChange={onChange}
        value={value || "0"} // Fallback to "0" if value is undefined or empty
        {...props}
      >
        {options}
      </select>
      {!props.disabled && (
        <ChevronDown className="w-4 h-4 absolute right-2 top-2 text-gray-700 pointer-events-none" />
      )}
    </div>
  );
}

export function ToggleSwitch({ checked, onChange, loading = false }) {
  return (
    <label className="inline-flex items-center cursor-pointer">
      <input
        type="checkbox"
        checked={checked}
        onChange={onChange}
        className="sr-only peer"
        disabled={loading}
      />

      {loading ? (
        <span className="text-xl w-11 text-gray-500 flex items-center flex justify-center pb-2 relative">
          <span className="animate-dots"></span>
        </span>
      ) : (
        <div
          className=" relative w-11 h-5 bg-gray-200 peer-focus:outline-none peer-focus:ring-2 
      peer-focus:ring-blue-300 rounded-full peer peer-checked:bg-blue-800 after:content-[''] after:absolute after:top-[2px] after:right-[2px] 
      after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:after:-translate-x-[20px]"
        ></div>
      )}
    </label>
  );
}

export function Checkbox({
  id,
  onChange,
  className = "",
  checked,
  disabled = false,
}) {
  return (
    <label
      htmlFor={id}
      className={`inline-flex relative items-center cursor-pointer space-x-2 ${
        disabled ? "opacity-50 cursor-not-allowed" : ""
      } ${className}`}
    >
      <input
        id={id}
        type="checkbox"
        onChange={onChange}
        disabled={disabled}
        checked={checked}
        className="sr-only peer"
      />

      <div
        className={`
          w-5 h-5 border border-blue-400 
          flex items-center justify-center 
          peer-checked:bg-blue-600 
          peer-checked:border-blue-600
          transition duration-150 ease-in-out
        `}
      >
        {/* Only show checkmark when checked */}
      </div>

      <Check
        strokeWidth={4}
        stroke="white"
        className="w-3 h-3 text-white hidden peer-checked:block absolute left-1"
      />
    </label>
  );
}

export function HierarchicalDropdown({ data, onChange, value = [] }) {
  const [isOpen, setIsOpen] = useState(false);
  const [expandedYears, setExpandedYears] = useState({});
  const [expandedMonths, setExpandedMonths] = useState({});
  const [selected, setSelected] = useState(value || []);
  const dropdownRef = useRef(null);

  // Sync selected state with value prop, but only if value has changed
  const prevValueRef = useRef();

  useEffect(() => {
    const prevValue = prevValueRef.current;
    if (JSON.stringify(value) !== JSON.stringify(prevValue)) {
      setSelected(value || []);
      prevValueRef.current = value;
    }
  }, [value]);

  // Handle clicks outside to close dropdown
  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const toggleYear = (year) => {
    setExpandedYears((prev) => ({ ...prev, [year]: !prev[year] }));
  };

  const toggleMonth = (year, month) => {
    const key = `${year}-${month}`;
    setExpandedMonths((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const isSelected = (yearOrDateStr, month, day) => {
    if (typeof month === "undefined") {
      // Simple call like isSelected("2024-06-03")
      return selected.includes(yearOrDateStr);
    }

    const monthIndex = new Date(`${month} 1, 2000`).getMonth() + 1;
    const dateStr = `${yearOrDateStr}-${monthIndex
      .toString()
      .padStart(2, "0")}-${day}`;
    return selected.includes(dateStr);
  };

  const toggleSelection = (year, month, day) => {
    const monthIndex = new Date(`${month} 1, 2000`).getMonth() + 1;
    const dateString = `${year}-${monthIndex
      .toString()
      .padStart(2, "0")}-${day}`;

    const newSelected = selected.includes(dateString)
      ? selected.filter((v) => v !== dateString)
      : [...selected, dateString];

    setSelected(newSelected);
    onChange?.(newSelected);
  };

  const displayLabel =
    selected.length > 0
      ? selected
          .map((d) =>
            new Date(d).toLocaleDateString(undefined, {
              year: "numeric",
              month: "short",
              day: "numeric",
            })
          )
          .join(", ")
      : "Select dates";

  return (
    <div className="relative w-full" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen((prev) => !prev)}
        className="w-full p-1.5 px-3 text-sm bg-darkBlue text-white border border-gray-500 rounded flex justify-between items-center"
      >
        <span className="truncate">{displayLabel}</span>
        <ChevronDown
          className={`w-4 h-4 text-white transition-transform ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </button>

      {isOpen && (
        <div className="absolute z-10 mt-1 w-full bg-darkBlue text-white border border-gray-500 rounded max-h-60 overflow-y-auto p-2">
          {Object.entries(data).map(([year, months]) => (
            <div key={year} className="mb-1">
              <div
                className="flex items-center cursor-pointer"
                onClick={() => toggleYear(year)}
              >
                {expandedYears[year] ? (
                  <ChevronDown className="w-4 h-4 mr-1" />
                ) : (
                  <ChevronRight className="w-4 h-4 mr-1" />
                )}
                <input
                  type="checkbox"
                  checked={Object.entries(months)
                    .flatMap(([month, days]) =>
                      days.map((day) => {
                        const monthIndex =
                          new Date(`${month} 1, 2000`).getMonth() + 1;
                        const dateStr = `${year}-${monthIndex
                          .toString()
                          .padStart(2, "0")}-${day}`;
                        return dateStr;
                      })
                    )
                    .every((d) => selected.includes(d))}
                  onChange={() => {
                    const allDays = Object.entries(months).flatMap(
                      ([month, days]) =>
                        days.map((day) => {
                          const monthIndex =
                            new Date(`${month} 1, 2000`).getMonth() + 1;
                          return `${year}-${monthIndex
                            .toString()
                            .padStart(2, "0")}-${day}`;
                        })
                    );

                    const newSelected = allDays.every((d) => isSelected(d))
                      ? selected.filter((v) => !allDays.includes(v))
                      : [...new Set([...selected, ...allDays])];
                    setSelected(newSelected);
                    onChange?.(newSelected);
                  }}
                  onClick={(e) => e.stopPropagation()}
                  className="mr-2"
                />
                {year}
              </div>

              {expandedYears[year] &&
                Object.entries(months).map(([month, days]) => (
                  <div key={month} className="ml-4 mb-1">
                    <div
                      className="flex items-center cursor-pointer"
                      onClick={() => toggleMonth(year, month)}
                    >
                      {expandedMonths[`${year}-${month}`] ? (
                        <ChevronDown className="w-4 h-4 mr-1" />
                      ) : (
                        <ChevronRight className="w-4 h-4 mr-1" />
                      )}
                      <input
                        type="checkbox"
                        checked={days.every((day) => {
                          const monthIndex =
                            new Date(`${month} 1, 2000`).getMonth() + 1;
                          const dateStr = `${year}-${monthIndex
                            .toString()
                            .padStart(2, "0")}-${day}`;
                          return selected.includes(dateStr);
                        })}
                        onChange={() => {
                          const fullDates = days.map((day) => {
                            const monthIndex =
                              new Date(`${month} 1, 2000`).getMonth() + 1;
                            return `${year}-${monthIndex
                              .toString()
                              .padStart(2, "0")}-${day}`;
                          });

                          const newSelected = fullDates.every((d) =>
                            selected.includes(d)
                          )
                            ? selected.filter((v) => !fullDates.includes(v))
                            : [...new Set([...selected, ...fullDates])];

                          setSelected(newSelected);
                          onChange?.(newSelected);
                        }}
                        onClick={(e) => e.stopPropagation()}
                        className="mr-2"
                      />
                      {month}
                    </div>

                    {expandedMonths[`${year}-${month}`] &&
                      days.map((day) => (
                        <div key={day} className="ml-8 flex items-center">
                          <input
                            type="checkbox"
                            checked={isSelected(year, month, day)}
                            onChange={() => toggleSelection(year, month, day)}
                            className="mr-2"
                          />
                          {day}
                        </div>
                      ))}
                  </div>
                ))}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export function FilterDropdown3({
  options,
  multiple,
  onChange,
  value = [],
  ...props
}) {
  const items = options;

  const [selectedItems, setSelectedItems] = React.useState(
    items.filter((item) => value.includes(item.value))
  );

  React.useEffect(() => {
    const newSelectedItems = items.filter((item) => value.includes(item.value));
    if (
      newSelectedItems.length !== selectedItems.length ||
      newSelectedItems.some(
        (item, index) => item.value !== selectedItems[index]?.value
      )
    ) {
      setSelectedItems(newSelectedItems);
    }
  }, [value, items]);

  const {
    isOpen,
    setIsOpen,
    highlightedIndex,
    getToggleButtonProps,
    getMenuProps,
    getItemProps,
  } = useSelect({
    items,
    selectedItem: null,
    itemToString: (item) => (item ? item.label : ""),
    onSelectedItemChange: () => {
      // We’ll handle selection manually inside onClick
    },
    stateReducer: (state, actionAndChanges) => {
      const { changes, type } = actionAndChanges;
      switch (type) {
        case useSelect.stateChangeTypes.ItemClick:
        case useSelect.stateChangeTypes.MenuKeyDownEnter:
        case useSelect.stateChangeTypes.MenuKeyDownSpaceButton:
          return {
            ...changes,
            isOpen: true, // Keep open after selection
          };
        default:
          return changes;
      }
    },
  });

  const toggleItem = (item) => {
    let updatedItems;
    const isSelected = selectedItems.some((i) => i.value === item.value);

    if (item.value === "") {
      updatedItems = isSelected ? [] : [item]; // Toggle "All"
    } else {
      updatedItems = isSelected
        ? selectedItems.filter((i) => i.value !== item.value)
        : [...selectedItems.filter((i) => i.value !== ""), item];
    }

    setSelectedItems(updatedItems);

    const selectedValues = updatedItems.map((i) => i.value);
    onChange?.({
      target: {
        selectedOptions: selectedValues.map((val) => ({ value: val })),
      },
    });
  };

  // Close dropdown when clicking outside
  const dropdownRef = React.useRef(null);
  React.useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        // setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [setIsOpen]);

  const displayText =
    selectedItems.length > 0
      ? selectedItems.some((item) => item.value === "")
        ? "All"
        : selectedItems.map((item) => item.label).join(", ")
      : "Select options";

  return (
    <div className="relative w-full" ref={dropdownRef}>
      <button
        type="button"
        {...getToggleButtonProps({
          className:
            "w-full p-1.5 px-3 text-sm bg-darkBlue text-white border border-gray-500 rounded flex justify-between items-center",
        })}
      >
        <span className="truncate">{displayText}</span>
        <ChevronDown
          className={`w-4 h-4 text-white transition-transform ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </button>

      <ul
        {...getMenuProps({
          className: `absolute z-10 w-full mt-1 bg-darkBlue border border-gray-500 rounded max-h-60 overflow-y-auto ${
            isOpen ? "block" : "hidden"
          }`,
        })}
      >
        {isOpen &&
          items.map((item, index) => {
            const isChecked = selectedItems.some(
              (selectedItem) => selectedItem.value === item.value
            );
            return (
              <li
                key={`${item.value}-${index}`}
                {...getItemProps({
                  item,
                  index,
                  onClick: () => toggleItem(item),
                  className: `flex items-center p-2 text-white text-sm cursor-pointer ${
                    highlightedIndex === index ? "bg-gray-700" : ""
                  }`,
                })}
              >
                <input
                  type="checkbox"
                  checked={isChecked}
                  readOnly
                  className="mr-2 h-4 w-4 text-indigo-600 border-gray-500 rounded"
                />
                {item.label}
              </li>
            );
          })}
      </ul>
    </div>
  );
}
