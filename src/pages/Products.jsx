import React, { useState, useEffect, useContext } from 'react';
import { base44 } from '@/api/base44Client';
import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { motion } from 'framer-motion';
import { Search, Filter, Package, Palette, ShoppingCart, Plus, Minus, X } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import GlassCard from '@/components/ui/GlassCard';
import { CartContext } from '@/Layout';

const categoryInfo = {
  'corporate-gifts': { label: 'Corporate Gifts', color: 'from-violet-500 to-blue-600' },
  'event-supplies': { label: 'Event Supplies', color: 'from-orange-500 to-red-500' },
  'interior-products': { label: 'Interior Products', color: 'from-emerald-500 to-teal-600' },
  'apparel': { label: 'Apparel', color: 'from-indigo-500 to-cyan-500' }
};

const sampleProducts = [
  { id: '1', name: 'Executive Pen Set', category: 'corporate-gifts', subcategory: 'Writing', image_url: 'https://images.unsplash.com/photo-1585336261022-680e295ce3fe?w=400&h=300&fit=crop', min_order_quantity: 50, price_range: '$15-25/unit', custom_branding: true },
  { id: '2', name: 'Leather Portfolio', category: 'corporate-gifts', subcategory: 'Accessories', image_url: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=400&h=300&fit=crop', min_order_quantity: 25, price_range: '$45-75/unit', custom_branding: true },
  { id: '3', name: 'Premium T-Shirt', category: 'apparel', subcategory: 'T-Shirts', image_url: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=300&fit=crop', min_order_quantity: 100, price_range: '$8-15/unit', custom_branding: true },
  { id: '4', name: 'Corporate Polo', category: 'apparel', subcategory: 'Polos', image_url: 'https://images.unsplash.com/photo-1625910513413-5fc44aa182c8?w=400&h=300&fit=crop', min_order_quantity: 50, price_range: '$18-28/unit', custom_branding: true },
  { id: '5', name: 'Event Banner Stand', category: 'event-supplies', subcategory: 'Signage', image_url: 'https://images.unsplash.com/photo-1475721027785-f74eccf877e2?w=400&h=300&fit=crop', min_order_quantity: 10, price_range: '$75-150/unit', custom_branding: true },
  { id: '6', name: 'Conference Badge Kit', category: 'event-supplies', subcategory: 'Badges', image_url: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=400&h=300&fit=crop', min_order_quantity: 100, price_range: '$3-8/unit', custom_branding: true },
  { id: '7', name: 'Office Desk System', category: 'interior-products', subcategory: 'Furniture', image_url: 'https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?w=400&h=300&fit=crop', min_order_quantity: 5, price_range: '$350-650/unit', custom_branding: false },
  { id: '8', name: 'Ergonomic Chair', category: 'interior-products', subcategory: 'Seating', image_url: 'https://images.unsplash.com/photo-1580480055273-228ff5388ef8?w=400&h=300&fit=crop', min_order_quantity: 10, price_range: '$250-450/unit', custom_branding: false },
];

function ProductCard({ product }) {
  const { addToCart } = useContext(CartContext);
  const [quantity, setQuantity] = useState(product.min_order_quantity || 50);
  const catInfo = categoryInfo[product.category] || { label: 'Product', color: 'from-gray-400 to-gray-600' };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <GlassCard className="overflow-hidden group">
        <div className="relative h-48 overflow-hidden">
          <img
            src={product.image_url || 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=300&fit=crop'}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          />
          <div className="absolute top-4 left-4">
            <Badge className={`bg-gradient-to-r ${catInfo.color} text-white border-0`}>
              {catInfo.label}
            </Badge>
          </div>
          {product.custom_branding && (
            <div className="absolute top-4 right-4">
              <Badge variant="secondary" className="bg-white/90 text-gray-700">
                <Palette className="w-3 h-3 mr-1" /> Custom Branding
              </Badge>
            </div>
          )}
        </div>
        <div className="p-5">
          <h3 className="font-semibold text-gray-900 mb-1">{product.name}</h3>
          <p className="text-sm text-gray-500 mb-3">{product.subcategory}</p>
          
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-sm text-gray-500">MOQ</p>
              <p className="font-medium text-gray-900">{product.min_order_quantity} units</p>
            </div>
            <div className="text-right">
              <p className="text-sm text-gray-500">Price Range</p>
              <p className="font-medium text-gray-900">{product.price_range}</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div className="flex items-center border rounded-xl overflow-hidden">
              <button
                onClick={() => setQuantity(Math.max(product.min_order_quantity, quantity - 10))}
                className="p-2 hover:bg-gray-100 transition-colors"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="px-3 font-medium">{quantity}</span>
              <button
                onClick={() => setQuantity(quantity + 10)}
                className="p-2 hover:bg-gray-100 transition-colors"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
            <Button
              onClick={() => addToCart(product, quantity)}
              className="flex-1 bg-gradient-to-r from-violet-600 to-blue-600 text-white rounded-xl"
            >
              Add to Inquiry
            </Button>
          </div>
        </div>
      </GlassCard>
    </motion.div>
  );
}

function CartDrawer() {
  const { cart, removeFromCart, updateQuantity, clearCart } = useContext(CartContext);
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="outline" className="relative rounded-2xl">
          <ShoppingCart className="w-5 h-5 mr-2" />
          Inquiry Cart
          {cart.length > 0 && (
            <Badge className="absolute -top-2 -right-2 bg-violet-600 text-white h-6 w-6 rounded-full p-0 flex items-center justify-center">
              {cart.length}
            </Badge>
          )}
        </Button>
      </SheetTrigger>
      <SheetContent className="w-full sm:max-w-md">
        <SheetHeader>
          <SheetTitle>Inquiry Cart ({totalItems} items)</SheetTitle>
        </SheetHeader>
        <div className="mt-6 space-y-4 max-h-[60vh] overflow-auto">
          {cart.length === 0 ? (
            <div className="text-center py-12 text-gray-500">
              <Package className="w-12 h-12 mx-auto mb-4 opacity-30" />
              <p>Your inquiry cart is empty</p>
            </div>
          ) : (
            cart.map((item) => (
              <div key={item.product.id} className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl">
                <img
                  src={item.product.image_url}
                  alt={item.product.name}
                  className="w-16 h-16 object-cover rounded-lg"
                />
                <div className="flex-1">
                  <h4 className="font-medium text-gray-900">{item.product.name}</h4>
                  <p className="text-sm text-gray-500">{item.quantity} units</p>
                </div>
                <button
                  onClick={() => removeFromCart(item.product.id)}
                  className="p-2 hover:bg-gray-200 rounded-lg transition-colors"
                >
                  <X className="w-4 h-4 text-gray-500" />
                </button>
              </div>
            ))
          )}
        </div>
        {cart.length > 0 && (
          <div className="mt-6 space-y-3">
            <Link to={createPageUrl('Contact') + '?type=quote'}>
              <Button className="w-full bg-gradient-to-r from-violet-600 to-blue-600 text-white rounded-xl py-6">
                Request Quote
              </Button>
            </Link>
            <Button variant="outline" onClick={clearCart} className="w-full rounded-xl">
              Clear Cart
            </Button>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}

export default function Products() {
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');

  const { data: products = [] } = useQuery({
    queryKey: ['products'],
    queryFn: () => base44.entities.Product.list(),
  });

  const displayProducts = products.length > 0 ? products : sampleProducts;

  const filteredProducts = displayProducts.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = activeCategory === 'all' || product.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative py-20 bg-gradient-to-br from-gray-50 to-white overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-20 left-10 w-72 h-72 bg-violet-200/30 rounded-full blur-3xl" />
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-blue-200/30 rounded-full blur-3xl" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4"
          >
            Product Catalog
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg text-gray-600 max-w-2xl mx-auto"
          >
            Browse thousands of products ready for bulk orders with custom branding options.
          </motion.p>
        </div>
      </section>

      {/* Filters & Products */}
      <section className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Controls */}
        <div className="flex flex-col lg:flex-row items-center justify-between gap-4 mb-8">
          <div className="relative w-full lg:w-96">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <Input
              placeholder="Search products..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-12 rounded-2xl border-gray-200 h-12"
            />
          </div>
          <div className="flex items-center gap-4 w-full lg:w-auto overflow-x-auto pb-2 lg:pb-0">
            <div className="flex items-center gap-2">
              {[
                { id: 'all', label: 'All Products' },
                { id: 'corporate-gifts', label: 'Corporate Gifts' },
                { id: 'event-supplies', label: 'Events' },
                { id: 'interior-products', label: 'Interior' },
                { id: 'apparel', label: 'Apparel' }
              ].map((cat) => (
                <Button
                  key={cat.id}
                  variant={activeCategory === cat.id ? 'default' : 'outline'}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`rounded-xl whitespace-nowrap ${activeCategory === cat.id ? 'bg-gradient-to-r from-violet-600 to-blue-600 text-white' : ''}`}
                >
                  {cat.label}
                </Button>
              ))}
            </div>
            <CartDrawer />
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map((product, index) => (
            <ProductCard key={product.id || index} product={product} />
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-20">
            <Package className="w-16 h-16 mx-auto mb-4 text-gray-300" />
            <p className="text-gray-500">No products found matching your criteria.</p>
          </div>
        )}
      </section>
    </div>
  );
}