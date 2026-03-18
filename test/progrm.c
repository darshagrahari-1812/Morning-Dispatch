#include<stdio.h>
int main(){
    int i,j,k;
    for (i=1;i<=3;i++){ //rows
        for(j=3;j>i;j--){  //left-side space
            printf(" ");
        }
        for(k=1;k<=i;k++){  //*,middle & right-isde space
            printf("* ");
        }

        printf("\n");


    }
    return 0;   
}        


