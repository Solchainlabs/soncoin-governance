const { createClient } = require('@supabase/supabase-js');

const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
);

exports.handler = async () => {
  try {
    const [{ data: proposals, error: pErr }, { data: treasury }] = await Promise.all([
      supabase.from('proposals').select('*').order('created_at', { ascending: false }),
      supabase
        .from('balances')
        .select('balance')
        .eq('address', 'son1_0f3e1c5618ed076dd00dbc420a95b4289263f3a561ab2c17f6a2a1b7173fedda')
        .single()
    ]);

    if (pErr) throw pErr;

    return {
      statusCode: 200,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        ok: true,
        quorum_needed: 5000000000000000,
        treasury_balance: treasury ? treasury.balance : 0,
        proposals: proposals || []
      })
    };
  } catch (err) {
    return {
      statusCode: 500,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ok: false, error: err.message })
    };
  }
};
const { createClient } = require('@supabase/supabase-js');

const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
);

exports.handler = async () => {
  try {
    const [{ data: proposals, error: pErr }, { data: treasury }] = await Promise.all([
      supabase.from('proposals').select('*').order('created_at', { ascending: false }),
      supabase
        .from('balances')
        .select('amount')
        .eq('address', 'son1_0f3e1c5618ed076dd00dbc420a95b4289263f3a561ab2c17f6a2a1b7173fedda')
        .single()
    ]);

    if (pErr) throw pErr;

    return {
      statusCode: 200,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        ok: true,
        quorum_needed: 5000000000000000,
        treasury_balance: treasury ? treasury.amount : 0,
        proposals: proposals || []
      })
    };
  } catch (err) {
    return {
      statusCode: 500,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ok: false, error: err.message })
    };
  }
};
