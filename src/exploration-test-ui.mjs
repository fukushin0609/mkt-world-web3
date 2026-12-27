// The public session snapshot intentionally contains no bearer token.
export function equipmentAuth(auth,session,now=Date.now()) {
 return Boolean(auth&&session&&typeof auth.token==='string'&&auth.token.length>0&&typeof auth.wallet==='string'&&auth.wallet.length>0&&auth.wallet===session.wallet&&Number.isFinite(auth.expires)&&auth.expires===session.expires&&auth.expires>now&&(session.token===undefined||session.token===auth.token));
}
export function canClaimTestSet(data) {
 return data?.testMode===true&&data?.testClaimAvailable===true;
}
