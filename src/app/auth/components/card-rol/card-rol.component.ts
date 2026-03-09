import { Component, computed, input } from '@angular/core';
import { SlicePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { RolImagePipe } from '@auth/pipes/rol-image.pipe';
import { RolModel } from '@auth/interfaces/rol.interface';


@Component({
  selector: 'app-card-rol',
  imports: [RouterLink, SlicePipe, RolImagePipe],
  templateUrl: './card-rol.component.html',
  styleUrl: './card-rol.component.css'
})
export class CardRolComponent {
rolModel = input.required<RolModel>();

  imageUrl = computed(() => {
    return `http://localhost:3000/api/files/rolmodel/${
      this.rolModel().idrol
    }`;
  });
}
