import { useState } from 'react';
import { Alert, FlatList, Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const CAKES = [
  { id: '1', name: 'Chocolate Cake', price: 1200, desc: 'Rich chocolate cake for birthdays. Fresh cream & chocolate ganache.', image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=800' },
  { id: '2', name: 'Vanilla Cupcakes (6)', price: 800, desc: 'Soft vanilla cupcakes with buttercream.', image: 'https://images.unsplash.com/photo-1486427944299-d1955d23e34d?w=800' },
  { id: '3', name: 'Lotus Biscoff Cake', price: 1800, desc: 'Biscoff spread, crunchy biscuit topping.', image: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=800' },
  { id: '4', name: 'Fudge Brownies (4)', price: 600, desc: 'Fudgy chocolate brownies, best with chai.', image: 'https://images.unsplash.com/photo-1606312619070-d48b4c652a52?w=800' },
  { id: '5', name: 'Red Velvet Cake', price: 1500, desc: 'Classic red velvet with cream cheese frosting.', image: 'https://images.unsplash.com/photo-1586788680434-30d324b2d46f?w=800' },
  { id: '6', name: 'Pineapple Cake', price: 1100, desc: 'Light sponge with pineapple & cream.', image: 'https://images.unsplash.com/photo-1562777717-dc6984f65a63?w=800' },
  { id: '7', name: 'Chocolate Donuts (4)', price: 700, desc: 'Glazed chocolate donuts, soft inside.', image: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?w=800' },
  { id: '8', name: 'Cheesecake Slice', price: 950, desc: 'Creamy baked cheesecake with berry sauce.', image: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=800' },
  { id: '9', name: 'Banana Bread', price: 550, desc: 'Moist banana bread, perfect for tea time.', image: 'https://images.unsplash.com/photo-1606101273945-e9eba91c0dc4?w=800' },
  { id: '10', name: 'Coffee Cake', price: 1000, desc: 'Coffee flavour cake with walnuts.', image: 'https://images.unsplash.com/photo-1571115177098-24ec42ed204d?w=800' },
  { id: '11', name: 'Strawberry Cake', price: 1400, desc: 'Fresh strawberries & whipped cream.', image: 'https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?w=800' },
  { id: '12', name: 'Lemon Tart', price: 650, desc: 'Tangy lemon tart with buttery crust.', image: 'https://images.unsplash.com/photo-1519915028121-7d3463d20b13?w=800' },
  { id: '13', name: 'Cinnamon Rolls (4)', price: 750, desc: 'Warm cinnamon rolls with glaze.', image: 'https://images.unsplash.com/photo-1509365465985-25d11c17e812?w=800' },
  { id: '14', name: 'Oreo Cake', price: 1600, desc: 'Oreo crumbs, chocolate cream, kids favourite.', image: 'https://images.unsplash.com/photo-1606890737304-57a1ca8a5b62?w=800' },
  { id: '15', name: 'Carrot Cake', price: 900, desc: 'Carrot cake with walnuts & cream cheese.', image: 'https://images.unsplash.com/photo-1621303837174-89787a7d4729?w=800' },
  { id: '16', name: 'Choco Chip Cookies (6)', price: 500, desc: 'Crispy outside, soft inside cookies.', image: 'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=800' },
  { id: '17', name: 'Pistachio Cake', price: 1700, desc: 'Premium pistachio cake for special occasions.', image: 'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=800' },
  { id: '18', name: 'Birthday Special Cake', price: 2500, desc: '2 Pound custom birthday cake, any flavour.', image: 'https://images.unsplash.com/photo-1535141192574-5d4897c12636?w=800' },
];

export default function HomeScreen() {
  const [screen, setScreen] = useState('home');
  const [selected, setSelected] = useState<any>(CAKES[0]);
  const [cart, setCart] = useState<any[]>([]);
  const [orders, setOrders] = useState<any[]>([]);
  const total = cart.reduce((s, i) => s + i.price, 0);

  const addToCart = (item: any) => { setCart([...cart, item]); Alert.alert('Added', item.name + ' added to cart'); };
  const placeOrder = () => {
    if (cart.length === 0) { Alert.alert('Cart Empty', 'Please add something first'); return; }
    const newOrder = { id: Date.now().toString(), items: cart, total, date: new Date().toLocaleString(), status: 'Confirmed' };
    setOrders([newOrder, ...orders]); setCart([]); setScreen('confirm');
  };

  const renderContent = () => {
    if (screen === 'details') return (
      <ScrollView style={styles.container}>
        <TouchableOpacity onPress={() => setScreen('home')}><Text style={styles.back}>← Back</Text></TouchableOpacity>
        <Image source={{ uri: selected.image }} style={styles.detailImg} />
        <Text style={styles.title}>{selected.name}</Text>
        <Text style={styles.price}>Rs. {selected.price}</Text>
        <Text style={styles.desc}>{selected.desc}</Text>
        <Text style={styles.desc}>⭐ 4.8 • Made fresh on order • Delivery in 2-3 hours • Home Baker: Iqra's Kitchen</Text>
        <TouchableOpacity style={styles.orderBtn} onPress={() => addToCart(selected)}><Text style={styles.btnText}>Add to Cart</Text></TouchableOpacity>
        <TouchableOpacity style={[styles.orderBtn, { backgroundColor: '#ff8fab', marginTop: 10 }]} onPress={() => setScreen('cart')}><Text style={styles.btnText}>Go to Cart</Text></TouchableOpacity>
      </ScrollView>
    );
    if (screen === 'cart') return (
      <View style={styles.container}>
        <Text style={styles.title}>Your Cart</Text>
        {cart.length === 0 ? <Text style={styles.desc}>Cart is empty. Add some cakes!</Text> : null}
        <FlatList data={cart} keyExtractor={(item, idx) => item.id + idx} renderItem={({ item, index }) => (
          <View style={styles.card}><Text style={styles.name}>{item.name}</Text><Text style={styles.price}>Rs. {item.price}</Text>
          <TouchableOpacity onPress={() => setCart(cart.filter((_, i) => i !== index))}><Text style={{ color: 'red' }}>Remove</Text></TouchableOpacity></View>
        )} />
        <Text style={styles.cartText}>Total: Rs. {total}</Text>
        <TouchableOpacity style={styles.orderBtn} onPress={placeOrder}><Text style={styles.btnText}>Place Order</Text></TouchableOpacity>
      </View>
    );
    if (screen === 'confirm') return (
      <View style={[styles.container, { alignItems: 'center', justifyContent: 'center' }]}>
        <Text style={{ fontSize: 60 }}>✅</Text>
        <Text style={styles.title}>Order Confirmed!</Text>
        <Text style={styles.desc}>Thank you! Your baker will contact you soon.</Text>
        <Text style={styles.desc}>Order will arrive in 2-3 hours.</Text>
        <TouchableOpacity style={styles.orderBtn} onPress={() => setScreen('orders')}><Text style={styles.btnText}>View Order History</Text></TouchableOpacity>
      </View>
    );
    if (screen === 'orders') return (
      <View style={styles.container}>
        <Text style={styles.title}>Order History</Text>
        {orders.length === 0 ? <Text style={styles.desc}>No orders yet.</Text> : null}
        <FlatList data={orders} keyExtractor={item => item.id} renderItem={({ item }) => (
          <View style={styles.card}><Text style={styles.name}>Order #{item.id.slice(-4)}</Text><Text>{item.date}</Text><Text>Items: {item.items.length} • Total: Rs. {item.total}</Text><Text style={{ color: 'green', fontWeight: 'bold' }}>Status: {item.status}</Text></View>
        )} />
      </View>
    );
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Home Bakers</Text>
        <Text style={styles.subtitle}>Fresh cakes from home bakers near you</Text>
        <FlatList data={CAKES} keyExtractor={item => item.id} renderItem={({ item }) => (
          <TouchableOpacity style={styles.card} onPress={() => { setSelected(item); setScreen('details'); }}>
            <Image source={{ uri: item.image }} style={styles.image} />
            <Text style={styles.name}>{item.name}</Text>
            <Text>{item.desc}</Text>
            <Text style={styles.price}>Rs. {item.price}</Text>
            <TouchableOpacity style={styles.btn} onPress={() => addToCart(item)}><Text style={styles.btnText}>Add to Cart</Text></TouchableOpacity>
          </TouchableOpacity>
        )} />
      </View>
    );
  };

  return (
    <View style={{ flex: 1, backgroundColor: '#fff5f5' }}>
      <View style={{ flex: 1 }}>{renderContent()}</View>
      {/* Bottom Bar - Cart and Orders below */}
      <View style={styles.bottomBar}>
        <TouchableOpacity onPress={() => setScreen('home')} style={styles.bottomItem}>
          <Text style={styles.bottomEmoji}>🏠</Text><Text style={styles.bottomText}>Home</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => setScreen('cart')} style={styles.bottomItem}>
          <Text style={styles.bottomEmoji}>🛒</Text><Text style={styles.bottomText}>Cart ({cart.length})</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => setScreen('orders')} style={styles.bottomItem}>
          <Text style={styles.bottomEmoji}>📦</Text><Text style={styles.bottomText}>Orders</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#fff5f5', paddingTop: 50 },
  title: { fontSize: 28, fontWeight: 'bold', color: '#d6336c' },
  subtitle: { fontSize: 14, color: '#555', marginBottom: 15 },
  back: { fontSize: 16, color: '#d6336c', marginBottom: 10, fontWeight: 'bold' },
  card: { backgroundColor: 'white', padding: 15, borderRadius: 12, marginBottom: 12 },
  image: { width: '100%', height: 180, borderRadius: 10, marginBottom: 10 },
  detailImg: { width: '100%', height: 280, borderRadius: 12, marginBottom: 12 },
  name: { fontSize: 18, fontWeight: 'bold' },
  desc: { fontSize: 14, color: '#444', marginVertical: 5, lineHeight: 20 },
  price: { fontSize: 16, color: '#d6336c', marginVertical: 5, fontWeight: 'bold' },
  btn: { backgroundColor: '#ff8fab', padding: 10, borderRadius: 8, alignItems: 'center', marginTop: 8 },
  btnText: { color: 'white', fontWeight: 'bold' },
  cartText: { fontSize: 18, fontWeight: 'bold', marginVertical: 10 },
  orderBtn: { backgroundColor: '#d6336c', padding: 12, borderRadius: 8, alignItems: 'center' },
  bottomBar: { flexDirection: 'row', backgroundColor: 'white', paddingVertical: 12, paddingHorizontal: 10, borderTopWidth: 1, borderTopColor: '#eee' },
  bottomItem: { flex: 1, alignItems: 'center' },
  bottomEmoji: { fontSize: 22 },
  bottomText: { fontSize: 12, fontWeight: 'bold', color: '#d6336c', marginTop: 2 },
});