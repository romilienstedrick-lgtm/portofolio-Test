#include <stdio.h>

int main(void) {
    int a;
    int b;
    // int s;
    // int p;
    // int m;
    // int d;
    // printf("Enter the value of a: ");
    // scanf("%d", &a);
    // printf("Enter the value of b: ");
    // scanf("%d", &b);

    // s = a + b;
    // p = a * b;
    // m = a % b; 
    // d = a / b;

    // printf("La somme est %d \n", s);
    // printf("Le produit est %d \n", p);
    // printf("Le modulo est %d \n", m);
    // printf("La division est %d", d);


    // int m,n ;
    // printf("m ? :");
    // scanf("%d", &m);
    // printf("n ? :");
    // scanf("%d", &n);
    // printf("n = %d \n", n);
    // printf("%d + %d = %d \n",  m,n, m+n);
    // printf("%d - %d = %d \n", m,n, m-n);

    // return 0;

    int entier1, entier2; 
    float reponse;

    printf("entrer entier1: ");
    scanf("%d", &entier1);
    printf("entrer entier2: ");
    scanf("%d", &entier2);
    reponse = (float) entier2 * 100 / entier1;
    printf("pourcentage de presence: %.1f ", reponse);

    return 0;
}
 