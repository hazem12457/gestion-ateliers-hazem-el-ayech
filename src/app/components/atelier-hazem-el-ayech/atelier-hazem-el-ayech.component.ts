import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AtelierHazemElAyechService, Atelier } from '../../services/atelier-hazem-el-ayech.service';

@Component({
  selector: 'app-atelier-hazem-el-ayech',
  templateUrl: './atelier-hazem-el-ayech.component.html',
  styleUrls: ['./atelier-hazem-el-ayech.component.css']
})
export class AtelierHazemElAyechComponent implements OnInit {
  ateliers: Atelier[] = [];
  loading = false;
  error: string | null = null;

  constructor(
    private atelierService: AtelierHazemElAyechService,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.loadAteliers();
  }

  loadAteliers(): void {
    this.loading = true;
    this.error = null;
    this.atelierService.getAll().subscribe({
      next: (data: Atelier[]) => {
        this.ateliers = data;
        this.loading = false;
      },
      error: (err: any) => {
        this.error = 'Erreur lors du chargement des ateliers';
        console.error(err);
        this.loading = false;
      }
    });
  }

  viewAtelier(id: number | undefined): void {
    if (id) {
      this.router.navigate(['/ateliers-hazem-el-ayech', id]);
    }
  }

  editAtelier(id: number | undefined): void {
    if (id) {
      this.router.navigate(['/ateliers-hazem-el-ayech', id, 'edit']);
    }
  }

  deleteAtelier(id: number | undefined): void {
    if (id && confirm('Êtes-vous sûr de vouloir supprimer cet atelier ?')) {
      this.atelierService.delete(id).subscribe({
        next: () => {
          this.loadAteliers();
        },
        error: (err: any) => {
          this.error = 'Erreur lors de la suppression';
          console.error(err);
        }
      });
    }
  }

  createAtelier(): void {
    this.router.navigate(['/ateliers-hazem-el-ayech', 'new']);
  }

  getStatusLabel(statut: boolean | undefined): string {
    return statut ? 'Actif' : 'Inactif';
  }
}
