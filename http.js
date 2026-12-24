const crypto=require('crypto');
function send(res,status,data){res.status(status).json(data)}
function body(req){return req.body&&typeof req.body==='object'?req.body:{}}
function hash(s){return crypto.createHash('sha256').update(s).digest('hex')}
function token(){return crypto.randomBytes(32).toString('base64url')}
function cookie(res,name,value,maxAge){res.setHeader('Set-Cookie',`${name}=${value}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=${maxAge}`)}
function clear(res,name){cookie(res,name,'',0)}
function readCookie(req,name){const s=req.headers.cookie||'';const m=s.match(new RegExp('(?:^|; )'+name+'=([^;]*)'));return m?decodeURIComponent(m[1]):''}
function originOK(req){const o=req.headers.origin;if(!o)return true;const host=req.headers.host||'';try{return new URL(o).host===host||o===process.env.APP_ORIGIN}catch{return false}}
function method(req,res,m){if(req.method!==m){send(res,405,{error:'Method not allowed'});return false}if(!originOK(req)){send(res,403,{error:'Origin rejected'});return false}return true}
async function session(req,kind){const {init,sql}=require('./db');await init();const raw=readCookie(req,kind==='admin'?'te_admin':'te_session');if(!raw)return null;const q=kind==='admin'?`SELECT s.*,a.email FROM te_sessions s JOIN te_admins a ON a.id=s.admin_id WHERE s.token_hash=$1 AND s.admin_id IS NOT NULL AND s.revoked=false AND s.expires_at>now()`:`SELECT s.*,u.id,u.name,u.phone,u.email,u.status,u.referral_code FROM te_sessions s JOIN te_users u ON u.id=s.user_id WHERE s.token_hash=$1 AND s.user_id IS NOT NULL AND s.revoked=false AND s.expires_at>now()`;const r=await sql().query(q,[hash(raw)]);return r.rows[0]||null}
module.exports={send,body,hash,token,cookie,clear,readCookie,method,session};
