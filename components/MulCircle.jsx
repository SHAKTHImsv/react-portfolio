import React from 'react';
import Circle from './Circle';

function MulCircle() {
  const skillImages = [
    'https://raw.githubusercontent.com/devicons/devicon/master/icons/html5/html5-original.svg',
    'https://raw.githubusercontent.com/devicons/devicon/master/icons/css3/css3-original.svg',
    'https://raw.githubusercontent.com/devicons/devicon/master/icons/javascript/javascript-original.svg',
    'https://raw.githubusercontent.com/devicons/devicon/master/icons/react/react-original.svg',
    'https://raw.githubusercontent.com/devicons/devicon/master/icons/nodejs/nodejs-original.svg',
    'https://raw.githubusercontent.com/devicons/devicon/master/icons/express/express-original.svg',
    'https://raw.githubusercontent.com/devicons/devicon/master/icons/mongodb/mongodb-original.svg',
    'https://raw.githubusercontent.com/devicons/devicon/master/icons/java/java-original.svg',
    'https://raw.githubusercontent.com/devicons/devicon/master/icons/python/python-original.svg',
    'https://raw.githubusercontent.com/devicons/devicon/master/icons/mysql/mysql-original.svg',
    'https://raw.githubusercontent.com/devicons/devicon/master/icons/figma/figma-original.svg',
    'https://th.bing.com/th/id/OIP.diHTPLDDwQxQLx2GwMwhaQHaFI?w=256&h=180&c=7&r=0&o=7&pid=1.7&rm=3',
    'data:image/webp;base64,UklGRv4EAABXRUJQVlA4IPIEAACQHACdASqTALQAPp1On00lpCKiI9SYYLATiWNu4XKL/eHI+s8YpznBz4I8xzkjnI/j32AOcB5gP2R/UDsFfSB8gH9d/z3o3ewB+3vsH+WZ+6nwg/uV+13tYXhKeVqS325UnADSxfFtkw91ESoALNzPDL3SdcWq4aACzcrtoAs3K8xSKsPun1sRLc+IqoTaKD+N50opfweP7EzU/5JEB8wZVIKRxSLpVz5gn0l8GmVxv+xD9/pXjWEQS4sJ5ym9HSFv7EwR9IUtY131VGzVjUumIzE01AICrMaZuZ4Ze6Tri1XDQAWbmeGXuk64cAAA/vklf/583/iX8r4m//7RX/6iv/1Ff0aYMLQYKUMqkIUAADhG9CFaxbNmgvswQTkloIHnlkM9x+bjd0LI7ISngI+6/C3KiVow288hgEUp5I3jGslu5kHdfwGbSv+P7yDVHm0yefZocUVGV2UdUm/haxyylDUtJywrp1RvOyUDrerzvKnYeJAnjcHcVQ3qA+erLPFVM4z+uLf746ozlwPveoGOf4KjoOPT3b+WwVcYcMNFdDEDQ9IJbI5bbcsCOzkgaPRQ0DVjxfz6D4t2utHeU3SjZLMviH2LAD+Tz7pspH1TkhCxsfaHu0CKyHYXAXqDDxKMoxx9jWaWGG8IOu2En7O2H7UhnQyVSpmcavuqchS2/RDKsbxHue/yIlmXkaLji/Ppn/5khxRXzkduQW05H1+74lFIQrHQt/ZALqdnJ1ziV8PT2y/+3xI2G9ALxVsSbfqucvaW+zaLz9xjadugcQLwpju7ZksTJfnaIRGR/pCBfvY7tMkkUwLO8edTkYGqqJn0Osb/KFqrijqv66eAc4AMcyBvdwcFkaGYfTkh5T2AOiDFRDxIuaTuxU2wA3Qu5SSGi4UiNTLHQSwS6S5sc0+k5/6NROIfflYQg5QxSjQRw39JpuXWl3wuB9YRR+Ei7t5iWwecZcP1yUvZeYbxVtNIUF7T2+719M7eLZCQc7owhBD5J4xnvaldYytWoXBmfj/BiNcB749ymtqoGv/gB0vH6qbS8CN/kOqLaRCQe99aMPvtO0hNJwhtVH3uLOQHNsin9jVWebRR3cVIrwov1VUGIiYBT4y1pVNuNq7Pg/HRHzCJBreMGrjljyA/VR8Be632YF+V6yHA6RjxpW+nvMyiuw/c7a5/fYGZnd07kowjgc9al6+6Lj65T8mZMCanCLFOaqrlWxnR1EpS2YciTF8xyNXPtNCRAjvxUdzK77io/DyUuMBbo+0YKpp7/7dVaIcqdjj5wWNJuik2zqVzNVK/vvqqh6MyA/q/Jhj4113XSlhCuiSvWaWhllgOOU6B1s1uVed/1LH2PYO8kXMCM3rwQojHQtLirSEbKgmqAfz3soi9wXZxR2OIlD82xbjVivEX91fFgl52S0MSn4mhwsQaoKpf9+54mv34DODCSk3l6P8jtUynMngOku1/2INWUQ5sYgi4UcGZPyhLyIeDv95xzOJ4XaaimM5cv/lhHVQkeDt3LuUJBlqMEW7ZUPiG5eG/h7kVyS1ejGQhuCnfaFs6hikLQLfuH0uI8q5CHB0ZEFy+ukxRQBJJsQLfpATcVbvCaljFxkAfI6aF4wcRVUqhX3pQ1epipP/gv11Pwjouo/I6ktZAKhJgKDwNT02GJ8VEew4JWQYWaMAHKVgAA9CAAAA=',
    'https://raw.githubusercontent.com/devicons/devicon/master/icons/flutter/flutter-original.svg',
    'data:image/webp;base64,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',
  ];

  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center' }}>
      {skillImages.map((img, index) => (
        <Circle
          key={index}
          image={img}
          delay={index * 0.15} // stagger wave animation
        />
      ))}
    </div>
  );
}

export default MulCircle;
