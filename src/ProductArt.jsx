import React, { useId } from 'react';

export default function ProductArt({ product, hero = false }) {
  const id = useId().replace(/[^a-zA-Z0-9]/g, '');
  const accent = product.color;
  const g = name => 'url(#' + id + name + ')';
  const bag = product.shape === 'bag';
  return <svg className={'product-art' + (hero ? ' hero-art' : '')} viewBox={hero?'50 55 260 270':'0 0 360 360'} role="img" aria-label={product.name}>
    <defs>
      <linearGradient id={id+'body'} x1="0" x2="1">
        <stop stopColor="#101112"/><stop offset=".07" stopColor="#36383a"/><stop offset=".18" stopColor="#1c1e20"/>
        <stop offset=".46" stopColor="#282a2c"/><stop offset=".76" stopColor="#141617"/><stop offset=".94" stopColor="#303234"/><stop offset="1" stopColor="#101112"/>
      </linearGradient>
      <linearGradient id={id+'lid'} x1="0" x2="0" y1="0" y2="1">
        <stop stopColor="#444749"/><stop offset=".45" stopColor="#202224"/><stop offset="1" stopColor="#0c0d0e"/>
      </linearGradient>
      <linearGradient id={id+'shine'} x1="0" x2="1"><stop stopColor="#fff" stopOpacity=".18"/><stop offset=".3" stopColor="#fff" stopOpacity="0"/><stop offset="1" stopColor="#fff" stopOpacity="0"/></linearGradient>
      <radialGradient id={id+'shadow'}><stop stopColor="#000" stopOpacity=".42"/><stop offset="1" stopColor="#000" stopOpacity="0"/></radialGradient>
      <clipPath id={id+'clip'}><path d={bag ? 'M96 62 Q180 68 264 62 L273 286 Q268 301 180 305 Q95 301 87 286 Z' : 'M80 105 Q180 91 280 105 L274 270 Q270 294 180 298 Q90 294 86 270 Z'}/></clipPath>
    </defs>
    <ellipse cx="182" cy="302" rx="125" ry="24" fill={g('shadow')}/>
    <g clipPath={g('clip')}>
      <path d="M75 55 H285 V310 H75Z" fill={g('body')}/>
      <path d="M78 143 Q180 153 282 139 L280 252 Q180 267 80 251Z" fill="#151719"/>
      <path d="M71 232 L274 204 L284 216 L75 250Z" fill={accent} opacity=".9"/>
      <path d="M75 255 L282 223 L282 227 L76 261Z" fill={accent} opacity=".5"/>
      <path d="M78 266 L279 235 L279 238 L79 270Z" fill={accent} opacity=".3"/>
      <path d="M92 55 H133 V310 H92Z" fill={g('shine')}/>
      <g fill="#f5f5f0" fontFamily="Impact, Arial Narrow, sans-serif" textAnchor="middle">
        <text x="180" y={bag ? 108 : 139} fontSize="13" letterSpacing="2.5" fontWeight="bold">SPORTFUEL</text>
        <text x="180" y={bag ? 157 : 184} fontSize={product.artName.length > 10 ? '25' : '32'} fontWeight="900" letterSpacing="-.9">{product.artName}</text>
        <text x="180" y={bag ? 174 : 201} fontSize="8" letterSpacing="2.1" fill={accent}>{product.line}</text>
      </g>
      <g fill="#f5f5f0" fontFamily="Arial, sans-serif" textAnchor="middle">
        <text x="180" y="258" fontSize="7" letterSpacing="1.1">{product.flavor.toUpperCase()}</text>
        <text x="180" y="272" fontSize="6" opacity=".8">{product.size.toUpperCase()} · SPORT NUTRITION</text>
      </g>
    </g>
    {bag ? <g><path d="M95 61 Q180 67 265 61 L265 76 Q180 81 95 76Z" fill={g('lid')}/><path d="M99 69 Q180 75 262 69" stroke="#57595a" fill="none"/></g> :
      <g><path d="M77 88 Q180 74 283 88 L282 110 Q180 126 78 110Z" fill={g('lid')}/><ellipse cx="180" cy="88" rx="103" ry="12" fill="#36393b"/><ellipse cx="180" cy="87" rx="94" ry="8" fill="#292b2d"/>
      {Array.from({length:35}, (_,i) => <path key={i} d={'M'+(81+i*5.7)+' 92 v17'} stroke="#55585a" strokeOpacity=".42" strokeWidth="1.1"/>)}
      <path d="M79 111 Q180 126 281 111" stroke="#090a0b" strokeWidth="3" fill="none"/></g>}
  </svg>;
}
