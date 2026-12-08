<script setup lang="ts">
import { provideAuth } from "../composables/useAuth";
import { getAuthService } from "../services/auth.config";

/**
 * Inicializa el contexto utilizando el proveedor
 * correspondiente al entorno de la aplicación.
 */
provideAuth(getAuthService());
</script>

<template>
  <!-- Los componentes descendientes heredan el contexto de autenticación. -->
  <slot />
</template>
