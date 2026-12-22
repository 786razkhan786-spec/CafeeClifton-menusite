const SUPABASE_URL = 'https://jtwfeaudoiqowdhcwgmt.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_sjB08abPIaPEeE9BP23hSA_YhCI9nRT';

const sbClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

const CliftonDB = {
  async getMenu() {
    const { data, error } = await sbClient
      .from('menu_items')
      .select('*')
      .order('created_at', { ascending: true });
    if (error) throw error;
    return data || [];
  },
  async addMenuItem(item) {
    const { data, error } = await sbClient.from('menu_items').insert([item]).select().single();
    if (error) throw error;
    return data;
  },
  async deleteMenuItem(id) {
    const { error } = await sbClient.from('menu_items').delete().eq('id', id);
    if (error) throw error;
  },
  async createOrder(orderPayload) {
    const { data, error } = await sbClient.from('orders').insert([orderPayload]).select().single();
    if (error) throw error;
    return data;
  },
  async getOrders() {
    const { data, error } = await sbClient.from('orders').select('*').order('created_at', { ascending: false });
    if (error) throw error;
    return data || [];
  },
  async updateOrderStatus(id, status) {
    const { data, error } = await sbClient.from('orders').update({ status }).eq('id', id).select().single();
    if (error) throw error;
    return data;
  },
  async signIn(email, password) {
    const { data, error } = await sbClient.auth.signInWithPassword({ email, password });
    if (error) throw error;
    return data;
  },
  async signOut() {
    const { error } = await sbClient.auth.signOut();
    if (error) throw error;
  },
  async getSession() {
    const { data } = await sbClient.auth.getSession();
    return data.session;
  },
  subscribeOrders(onChange) {
    return sbClient
      .channel('public:orders')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'orders' }, (payload) => onChange(payload))
      .subscribe();
  }
};

window.CliftonDB = CliftonDB;
