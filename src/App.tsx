import { useState, useMemo } from 'react';
import { Header } from './components/Header';
import { TrainInfo } from './components/TrainInfo';
import { FilterBar } from './components/FilterBar';
import { FoodCard } from './components/FoodCard';
import { Cart } from './components/Cart';
import { OrderSuccess } from './components/OrderSuccess';
import { foodItems } from './data/foodItems';
import { FoodItem } from './types';

interface CartItem {
  food: FoodItem;
  quantity: number;
}

interface JourneyInfo {
  trainNumber: string;
  currentStation: string;
  nextStation: string;
  coachNumber: string;
  seatNumber: string;
  estimatedArrival: string;
}

function App() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [journeyInfo, setJourneyInfo] = useState<JourneyInfo | null>(null);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [orderId, setOrderId] = useState('');

  // Filter states
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedCuisine, setSelectedCuisine] = useState('All');
  const [spiceFilter, setSpiceFilter] = useState('All');
  const [dietFilter, setDietFilter] = useState('All');

  const handleQuantityChange = (foodId: string, quantity: number) => {
    setCart(prevCart => {
      const existingItem = prevCart.find(item => item.food.id === foodId);
      
      if (quantity === 0) {
        return prevCart.filter(item => item.food.id !== foodId);
      }
      
      if (existingItem) {
        return prevCart.map(item =>
          item.food.id === foodId ? { ...item, quantity } : item
        );
      } else {
        const food = foodItems.find(f => f.id === foodId);
        if (food) {
          return [...prevCart, { food, quantity }];
        }
      }
      
      return prevCart;
    });
  };

  const getItemQuantity = (foodId: string) => {
    const item = cart.find(item => item.food.id === foodId);
    return item ? item.quantity : 0;
  };

  const handleJourneyInfoUpdate = (info: JourneyInfo) => {
    setJourneyInfo(info);
  };

  const handleCheckout = () => {
    const newOrderId = 'RF' + Math.random().toString(36).substr(2, 9).toUpperCase();
    setOrderId(newOrderId);
    setOrderPlaced(true);
  };

  const handleNewOrder = () => {
    setOrderPlaced(false);
    setCart([]);
    setOrderId('');
  };

  const filteredFoods = useMemo(() => {
    return foodItems.filter(food => {
      if (selectedCategory !== 'All' && food.category !== selectedCategory) return false;
      if (selectedCuisine !== 'All' && food.cuisine !== selectedCuisine) return false;
      if (spiceFilter !== 'All' && food.spiceLevel !== spiceFilter) return false;
      
      if (dietFilter === 'Veg' && !food.isVeg) return false;
      if (dietFilter === 'Jain' && !food.isJain) return false;
      if (dietFilter === 'Non-Veg' && food.isVeg) return false;
      
      return true;
    });
  }, [selectedCategory, selectedCuisine, spiceFilter, dietFilter]);

  const totalAmount = cart.reduce((sum, item) => sum + (item.food.price * item.quantity), 0) + 
    (cart.length > 0 && cart.reduce((sum, item) => sum + (item.food.price * item.quantity), 0) <= 200 ? 25 : 0);

  if (orderPlaced) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-orange-50 via-red-50 to-green-50">
        <Header 
          currentStation={journeyInfo?.currentStation} 
          trainNumber={journeyInfo?.trainNumber} 
        />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <OrderSuccess
            orderId={orderId}
            deliveryStation={journeyInfo?.nextStation || ''}
            estimatedDelivery={journeyInfo?.estimatedArrival || ''}
            trainNumber={journeyInfo?.trainNumber || ''}
            totalAmount={totalAmount}
            onNewOrder={handleNewOrder}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-red-50 to-green-50">
      <Header 
        currentStation={journeyInfo?.currentStation} 
        trainNumber={journeyInfo?.trainNumber} 
      />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {!journeyInfo && (
          <TrainInfo onTrainInfoUpdate={handleJourneyInfoUpdate} />
        )}

        {journeyInfo && (
          <>
            <FilterBar
              selectedCategory={selectedCategory}
              selectedCuisine={selectedCuisine}
              spiceFilter={spiceFilter}
              dietFilter={dietFilter}
              onCategoryChange={setSelectedCategory}
              onCuisineChange={setSelectedCuisine}
              onSpiceFilterChange={setSpiceFilter}
              onDietFilterChange={setDietFilter}
            />

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
              <div className="lg:col-span-3">
                <div className="mb-6">
                  <h2 className="text-2xl font-bold text-gray-900 mb-2">
                    Delicious Food Delivered to {journeyInfo.nextStation}
                  </h2>
                  <p className="text-gray-600">
                    Fresh, safe, and hygienic food prepared with love • Arriving at {journeyInfo.estimatedArrival}
                  </p>
                </div>

                {filteredFoods.length === 0 ? (
                  <div className="text-center py-12">
                    <p className="text-gray-500 text-lg">No food items match your current filters</p>
                    <p className="text-gray-400 mt-2">Try adjusting your filter preferences</p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                    {filteredFoods.map(food => (
                      <FoodCard
                        key={food.id}
                        food={food}
                        quantity={getItemQuantity(food.id)}
                        onQuantityChange={handleQuantityChange}
                      />
                    ))}
                  </div>
                )}
              </div>

              <div className="lg:col-span-1">
                <div className="sticky top-8">
                  <Cart
                    items={cart}
                    onQuantityChange={handleQuantityChange}
                    onCheckout={handleCheckout}
                    deliveryStation={journeyInfo.nextStation}
                    estimatedDelivery={journeyInfo.estimatedArrival}
                  />
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default App;