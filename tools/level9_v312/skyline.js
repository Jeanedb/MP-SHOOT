if(Math.abs(X+7-x)<56)continue;
   q.fillStyle=c;
   q.beginPath();q.moveTo(X-21,610);q.lineTo(X-4,Y+34);q.lineTo(X,Y+10);
   q.lineTo(X+4,Y+7);q.lineTo(X+7,Y-12-i%17);q.lineTo(X+12,Y+14);
   q.lineTo(X+20,Y+6);q.lineTo(X+24,Y+36);q.lineTo(X+38,610);q.fill();
   if(i%5===0){q.fillRect(X-6,Y+13,26,55);q.fillRect(X-7,Y+5,3,10);
    q.fillRect(X+18,Y+5,3,10);q.fillStyle='#fc762a';
    for(let j=0;j<4;j++)q.fillRect(X-3+j*6,Y+17,1,9);}
