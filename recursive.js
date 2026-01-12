for (let string = "#" ; string.length <= 7 ; string = string + "#"){
    console.log(string);
}


for (let n = 1 ; n <= 8 ; n = n + 1){
    for (let i = 1 ; i <= 8 ; i = i + 1){
        hairetu = [];
        if (i % 2 == 1){
             hairetu.push(" ");
        } else if (i % 2 == 0){
             hairetu.push("#");
        }
    
    hairetu.push("/n");
}
}