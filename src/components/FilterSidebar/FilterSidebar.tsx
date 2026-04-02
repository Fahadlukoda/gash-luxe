// components/FilterSidebar/FilterSidebar.tsx
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import styles from './FilterSidebar.module.css';

interface FilterSidebarProps {
  onFilterChange: (filters: any) => void;
  onClose?: () => void;
  isMobile?: boolean;
  // Optional props for external data (if provided, use them instead of internal)
  categories?: Array<{
    id: string;
    name: string;
    icon: string;
    count: number;
  }>;
  designers?: Array<{
    id: string;
    name: string;
    count: number;
    isSignature?: boolean;
    isNew?: boolean;
  }>;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  priceRanges?: any;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  occasions?: any;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  seasons?: any;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  activeFilters?: any;
}

const FilterSidebar: React.FC<FilterSidebarProps> = ({ 
  onFilterChange, 
  onClose, 
  isMobile = false,
  categories: externalCategories,
  designers: externalDesigners,
  // Accept but ignore these props
  priceRanges: _priceRanges,
  occasions: _occasions,
  seasons: _seasons,
  activeFilters: _activeFilters
}) => {
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedDesigners, setSelectedDesigners] = useState<string[]>([]);
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 5000000]);
  const [selectedSizes, setSelectedSizes] = useState<string[]>([]);
  const [selectedColors, setSelectedColors] = useState<string[]>([]);
  const [tempPriceRange, setTempPriceRange] = useState<[number, number]>([0, 5000000]);
  const [activeFilterCount, setActiveFilterCount] = useState(0);

  // Use external categories if provided, otherwise use internal defaults
  const categories = externalCategories || [
    { id: 'evening', name: 'Evening Gowns', count: 24, icon: 'bi-gem' },
    { id: 'cocktail', name: 'Cocktail', count: 18, icon: 'bi-cup-straw' },
    { id: 'daywear', name: 'Day Wear', count: 15, icon: 'bi-sun' },
    { id: 'accessories', name: 'Accessories', count: 12, icon: 'bi-handbag' },
    { id: 'cultural', name: 'Cultural', count: 8, icon: 'bi-tree' },
  ];

  // Use external designers if provided, otherwise use internal defaults
  const designers = externalDesigners || [
    { id: 'sheilah-gashumba', name: 'Sheilah Gashumba', count: 12, isSignature: true },
    { id: 'gashluxe-couture', name: 'GashLuxe Couture', count: 10, isNew: true },
    { id: 'gashluxe-accessories', name: 'GashLuxe Accessories', count: 8 },
    { id: 'gashluxe-footwear', name: 'GashLuxe Footwear', count: 6 },
    { id: 'gashluxe-jewelry', name: 'GashLuxe Jewelry', count: 7 },
  ];

  // Size chart with visual indicators
  const sizes = [
    { label: 'XXS', uk: '4', us: '0', available: 5 },
    { label: 'XS', uk: '6', us: '2', available: 8 },
    { label: 'S', uk: '8-10', us: '4-6', available: 12 },
    { label: 'M', uk: '12', us: '8', available: 15 },
    { label: 'L', uk: '14-16', us: '10-12', available: 10 },
    { label: 'XL', uk: '18', us: '14', available: 6 },
    { label: 'XXL', uk: '20', us: '16', available: 4 },
    { label: 'OS', uk: 'One Size', us: 'OS', available: 20 },
  ];

  // Color families for better organization
  const colorFamilies = [
    {
      name: 'Pinks & Reds',
      colors: [
        { name: 'Gash Pink', code: '#ff1493', count: 15 },
        { name: 'Ruby', code: '#e0115f', count: 8 },
        { name: 'Burgundy', code: '#800020', count: 6 },
      ]
    },
    {
      name: 'Golds & Neutrals',
      colors: [
        { name: 'Luxe Gold', code: '#ffd700', count: 20 },
        { name: 'Champagne', code: '#f7e7ce', count: 12 },
        { name: 'Ivory', code: '#fffff0', count: 10 },
        { name: 'Peach', code: '#ffdab9', count: 8 },
      ]
    },
    {
      name: 'Darks & Jewel Tones',
      colors: [
        { name: 'Midnight', code: '#2c1a2c', count: 12 },
        { name: 'Sapphire', code: '#4169e1', count: 9 },
        { name: 'Emerald', code: '#008000', count: 7 },
        { name: 'Rose Gold', code: '#b76e79', count: 11 },
      ]
    }
  ];

  // Update active filter count
  useEffect(() => {
    const count = 
      selectedCategories.length +
      selectedDesigners.length +
      (priceRange[0] > 0 || priceRange[1] < 5000000 ? 1 : 0) +
      selectedSizes.length +
      selectedColors.length;
    setActiveFilterCount(count);
  }, [selectedCategories, selectedDesigners, priceRange, selectedSizes, selectedColors]);

  // Handle price range with debounce
  useEffect(() => {
    const timer = setTimeout(() => {
      if (tempPriceRange[0] !== priceRange[0] || tempPriceRange[1] !== priceRange[1]) {
        setPriceRange(tempPriceRange);
        onFilterChange({
          categories: selectedCategories,
          designers: selectedDesigners,
          priceRange: tempPriceRange,
          sizes: selectedSizes,
          colors: selectedColors,
        });
      }
    }, 300);

    return () => clearTimeout(timer);
  }, [tempPriceRange, selectedCategories, selectedDesigners, selectedSizes, selectedColors, onFilterChange]);

  const handleCategoryChange = (categoryId: string) => {
    const newCategories = selectedCategories.includes(categoryId)
      ? selectedCategories.filter(id => id !== categoryId)
      : [...selectedCategories, categoryId];
    
    setSelectedCategories(newCategories);
    onFilterChange({
      categories: newCategories,
      designers: selectedDesigners,
      priceRange,
      sizes: selectedSizes,
      colors: selectedColors,
    });
  };

  const handleDesignerChange = (designerId: string) => {
    const newDesigners = selectedDesigners.includes(designerId)
      ? selectedDesigners.filter(id => id !== designerId)
      : [...selectedDesigners, designerId];
    
    setSelectedDesigners(newDesigners);
    onFilterChange({
      categories: selectedCategories,
      designers: newDesigners,
      priceRange,
      sizes: selectedSizes,
      colors: selectedColors,
    });
  };

  const handleSizeChange = (sizeLabel: string) => {
    const newSizes = selectedSizes.includes(sizeLabel)
      ? selectedSizes.filter(s => s !== sizeLabel)
      : [...selectedSizes, sizeLabel];
    
    setSelectedSizes(newSizes);
    onFilterChange({
      categories: selectedCategories,
      designers: selectedDesigners,
      priceRange,
      sizes: newSizes,
      colors: selectedColors,
    });
  };

  const handleColorChange = (colorCode: string) => {
    const newColors = selectedColors.includes(colorCode)
      ? selectedColors.filter(c => c !== colorCode)
      : [...selectedColors, colorCode];
    
    setSelectedColors(newColors);
    onFilterChange({
      categories: selectedCategories,
      designers: selectedDesigners,
      priceRange,
      sizes: selectedSizes,
      colors: newColors,
    });
  };

  const clearAllFilters = () => {
    setSelectedCategories([]);
    setSelectedDesigners([]);
    setPriceRange([0, 5000000]);
    setTempPriceRange([0, 5000000]);
    setSelectedSizes([]);
    setSelectedColors([]);
    
    onFilterChange({
      categories: [],
      designers: [],
      priceRange: [0, 5000000],
      sizes: [],
      colors: [],
    });
  };

  const removeFilter = (type: string, value: string) => {
    switch(type) {
      case 'category':
        handleCategoryChange(value);
        break;
      case 'designer':
        handleDesignerChange(value);
        break;
      case 'size':
        handleSizeChange(value);
        break;
      case 'color':
        handleColorChange(value);
        break;
    }
  };

  // Format currency
  const formatUGX = (amount: number) => {
    return new Intl.NumberFormat('en-UG', {
      style: 'currency',
      currency: 'UGX',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  // Quick range presets
  const pricePresets = [
    { label: 'Under 500k', min: 0, max: 500000 },
    { label: '500k - 1M', min: 500000, max: 1000000 },
    { label: '1M - 2M', min: 1000000, max: 2000000 },
    { label: '2M - 5M', min: 2000000, max: 5000000 },
  ];

  return (
    <motion.div 
      className={`${styles.sidebar} ${isMobile ? styles.mobileSidebar : ''}`}
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.3 }}
    >
      {/* Header with close button for mobile */}
      <div className={styles.sidebarHeader}>
        <div className={styles.headerTitle}>
          <i className="bi bi-funnel"></i>
          <h3>Filters</h3>
          {activeFilterCount > 0 && (
            <span className={styles.filterBadge}>{activeFilterCount}</span>
          )}
        </div>
        <div className={styles.headerActions}>
          {activeFilterCount > 0 && (
            <motion.button 
              className={styles.clearAll}
              onClick={clearAllFilters}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <i className="bi bi-trash3"></i>
              Clear
            </motion.button>
          )}
          {isMobile && (
            <motion.button 
              className={styles.closeButton}
              onClick={onClose}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <i className="bi bi-x-lg"></i>
            </motion.button>
          )}
        </div>
      </div>

      {/* Active Filters Chips */}
      <AnimatePresence>
        {activeFilterCount > 0 && (
          <motion.div 
            className={styles.activeFilters}
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
          >
            <div className={styles.activeFiltersHeader}>
              <span className={styles.activeFiltersLabel}>Active Filters</span>
              <span className={styles.activeFiltersCount}>{activeFilterCount}</span>
            </div>
            <div className={styles.filterChips}>
              {selectedCategories.map(cat => {
                const category = categories.find(c => c.id === cat);
                return category && (
                  <motion.span 
                    key={`cat-${cat}`}
                    className={styles.filterChip}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    exit={{ scale: 0 }}
                    layout
                  >
                    <i className={category.icon}></i>
                    <span>{category.name}</span>
                    <i 
                      className="bi bi-x" 
                      onClick={() => removeFilter('category', cat)}
                    ></i>
                  </motion.span>
                );
              })}
              {selectedDesigners.map(des => {
                const designer = designers.find(d => d.id === des);
                return designer && (
                  <motion.span 
                    key={`des-${des}`}
                    className={styles.filterChip}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    exit={{ scale: 0 }}
                    layout
                  >
                    <i className="bi bi-person"></i>
                    <span>{designer.name.split(' ')[0]}</span>
                    <i 
                      className="bi bi-x" 
                      onClick={() => removeFilter('designer', des)}
                    ></i>
                  </motion.span>
                );
              })}
              {selectedSizes.map(size => (
                <motion.span 
                  key={`size-${size}`}
                  className={styles.filterChip}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  exit={{ scale: 0 }}
                  layout
                >
                  <i className="bi bi-rulers"></i>
                  <span>{size}</span>
                  <i 
                    className="bi bi-x" 
                    onClick={() => removeFilter('size', size)}
                  ></i>
                </motion.span>
              ))}
              {selectedColors.map(color => {
                const colorInfo = colorFamilies
                  .flatMap(f => f.colors)
                  .find(c => c.code === color);
                return colorInfo && (
                  <motion.span 
                    key={`color-${color}`}
                    className={styles.filterChip}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    exit={{ scale: 0 }}
                    layout
                  >
                    <span 
                      className={styles.colorDot} 
                      style={{ backgroundColor: color }}
                    ></span>
                    <span>{colorInfo.name}</span>
                    <i 
                      className="bi bi-x" 
                      onClick={() => removeFilter('color', color)}
                    ></i>
                  </motion.span>
                );
              })}
              {(priceRange[0] > 0 || priceRange[1] < 5000000) && (
                <motion.span 
                  className={styles.filterChip}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  exit={{ scale: 0 }}
                  layout
                >
                  <i className="bi bi-cash"></i>
                  <span>{formatUGX(priceRange[0])} - {formatUGX(priceRange[1])}</span>
                  <i 
                    className="bi bi-x" 
                    onClick={() => {
                      setPriceRange([0, 5000000]);
                      setTempPriceRange([0, 5000000]);
                    }}
                  ></i>
                </motion.span>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Categories - Quick Selection */}
      <div className={styles.filterGroup}>
        <h4 className={styles.filterGroupTitle}>
          <i className="bi bi-grid"></i>
          Categories
          <span className={styles.filterGroupCount}>{selectedCategories.length}</span>
        </h4>
        <div className={styles.categoryGrid}>
          {categories.map(category => (
            <motion.button
              key={category.id}
              className={`${styles.categoryPill} ${selectedCategories.includes(category.id) ? styles.selected : ''}`}
              onClick={() => handleCategoryChange(category.id)}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
            >
              <i className={category.icon}></i>
              <span>{category.name}</span>
              <span className={styles.categoryCount}>{category.count}</span>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Designers - With Badges */}
      <div className={styles.filterGroup}>
        <h4 className={styles.filterGroupTitle}>
          <i className="bi bi-person-badge"></i>
          Designers
          <span className={styles.filterGroupCount}>{selectedDesigners.length}</span>
        </h4>
        <div className={styles.designerList}>
          {designers.map(designer => (
            <motion.label
              key={designer.id}
              className={`${styles.designerItem} ${selectedDesigners.includes(designer.id) ? styles.selected : ''}`}
              whileHover={{ x: 5 }}
              whileTap={{ scale: 0.98 }}
            >
              <input
                type="checkbox"
                checked={selectedDesigners.includes(designer.id)}
                onChange={() => handleDesignerChange(designer.id)}
                className={styles.designerCheckbox}
              />
              <div className={styles.designerInfo}>
                <span className={styles.designerName}>
                  {designer.name}
                  {designer.isSignature && (
                    <span className={styles.signatureBadge} title="Signature Collection">
                      <i className="bi bi-diamond-fill"></i>
                    </span>
                  )}
                  {designer.isNew && (
                    <span className={styles.newBadge}>New</span>
                  )}
                </span>
                <span className={styles.designerCount}>{designer.count} pieces</span>
              </div>
            </motion.label>
          ))}
        </div>
      </div>

      {/* Price Range - With Visual Slider and Presets */}
      <div className={styles.filterGroup}>
        <h4 className={styles.filterGroupTitle}>
          <i className="bi bi-cash-stack"></i>
          Price Range
        </h4>
        
        {/* Price Presets */}
        <div className={styles.pricePresets}>
          {pricePresets.map(preset => (
            <motion.button
              key={preset.label}
              className={`${styles.pricePreset} ${
                priceRange[0] === preset.min && priceRange[1] === preset.max ? styles.active : ''
              }`}
              onClick={() => {
                setTempPriceRange([preset.min, preset.max]);
                setPriceRange([preset.min, preset.max]);
                onFilterChange({
                  categories: selectedCategories,
                  designers: selectedDesigners,
                  priceRange: [preset.min, preset.max],
                  sizes: selectedSizes,
                  colors: selectedColors,
                });
              }}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.95 }}
            >
              {preset.label}
            </motion.button>
          ))}
        </div>

        {/* Dual Range Slider */}
        <div className={styles.priceSliderContainer}>
          <div className={styles.priceSlider}>
            <input
              type="range"
              min={0}
              max={5000000}
              value={tempPriceRange[0]}
              onChange={(e) => setTempPriceRange([parseInt(e.target.value), tempPriceRange[1]])}
              className={styles.sliderMin}
              step={50000}
            />
            <input
              type="range"
              min={0}
              max={5000000}
              value={tempPriceRange[1]}
              onChange={(e) => setTempPriceRange([tempPriceRange[0], parseInt(e.target.value)])}
              className={styles.sliderMax}
              step={50000}
            />
            <div className={styles.sliderTrack}>
              <div 
                className={styles.sliderRange}
                style={{
                  left: `${(tempPriceRange[0] / 5000000) * 100}%`,
                  right: `${100 - (tempPriceRange[1] / 5000000) * 100}%`
                }}
              ></div>
            </div>
          </div>
        </div>

        {/* Price Inputs */}
        <div className={styles.priceInputs}>
          <div className={styles.priceInput}>
            <label>Min</label>
            <div className={styles.priceInputWrapper}>
              <span>UGX</span>
              <input
                type="text"
                value={tempPriceRange[0].toLocaleString()}
                onChange={(e) => {
                  const value = parseInt(e.target.value.replace(/,/g, '')) || 0;
                  setTempPriceRange([Math.min(value, tempPriceRange[1]), tempPriceRange[1]]);
                }}
              />
            </div>
          </div>
          <div className={styles.priceSeparator}>—</div>
          <div className={styles.priceInput}>
            <label>Max</label>
            <div className={styles.priceInputWrapper}>
              <span>UGX</span>
              <input
                type="text"
                value={tempPriceRange[1].toLocaleString()}
                onChange={(e) => {
                  const value = parseInt(e.target.value.replace(/,/g, '')) || 0;
                  setTempPriceRange([tempPriceRange[0], Math.max(value, tempPriceRange[0])]);
                }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Sizes - Visual Size Grid */}
      <div className={styles.filterGroup}>
        <h4 className={styles.filterGroupTitle}>
          <i className="bi bi-rulers"></i>
          Sizes
          <span className={styles.filterGroupCount}>{selectedSizes.length}</span>
        </h4>
        <div className={styles.sizeGrid}>
          {sizes.map(size => (
            <motion.button
              key={size.label}
              className={`${styles.sizeCard} ${selectedSizes.includes(size.label) ? styles.selected : ''}`}
              onClick={() => handleSizeChange(size.label)}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.95 }}
              disabled={size.available === 0}
            >
              <span className={styles.sizeLabel}>{size.label}</span>
              <span className={styles.sizeDetail}>UK {size.uk}</span>
              {size.available > 0 && (
                <span className={styles.sizeAvailability}>{size.available} left</span>
              )}
            </motion.button>
          ))}
        </div>
      </div>

      {/* Colors - Organized by Families */}
      <div className={styles.filterGroup}>
        <h4 className={styles.filterGroupTitle}>
          <i className="bi bi-palette"></i>
          Colors
          <span className={styles.filterGroupCount}>{selectedColors.length}</span>
        </h4>
        {colorFamilies.map(family => (
          <div key={family.name} className={styles.colorFamily}>
            <h5 className={styles.colorFamilyTitle}>{family.name}</h5>
            <div className={styles.colorGrid}>
              {family.colors.map(color => (
                <motion.button
                  key={color.code}
                  className={`${styles.colorSwatch} ${selectedColors.includes(color.code) ? styles.selected : ''}`}
                  onClick={() => handleColorChange(color.code)}
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  style={{ backgroundColor: color.code }}
                  title={`${color.name} (${color.count})`}
                >
                  {selectedColors.includes(color.code) && (
                    <i className="bi bi-check-lg"></i>
                  )}
                </motion.button>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Apply Button for Mobile */}
      {isMobile && (
        <motion.button 
          className={styles.applyButton}
          onClick={onClose}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <span>Apply Filters</span>
          {activeFilterCount > 0 && (
            <span className={styles.applyButtonBadge}>{activeFilterCount}</span>
          )}
          <i className="bi bi-check-lg"></i>
        </motion.button>
      )}
    </motion.div>
  );
};

export default FilterSidebar;