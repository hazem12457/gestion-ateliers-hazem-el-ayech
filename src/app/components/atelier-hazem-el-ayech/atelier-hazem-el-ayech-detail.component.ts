import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { AtelierHazemElAyechService, Atelier } from '../../services/atelier-hazem-el-ayech.service';

@Component({
  selector: 'app-atelier-hazem-el-ayech-detail',
  templateUrl: './atelier-hazem-el-ayech-detail.component.html',
  styleUrls: ['./atelier-hazem-el-ayech-detail.component.css']
})
export class AtelierHazemElAyechDetailComponent implements OnInit {
  atelier: Atelier | null = null;
  loading = false;
  error: string | null = null;

  constructor(
    private atelierService: AtelierHazemElAyechService,
    private route: ActivatedRoute,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      if (params['id']) {
        this.loadAtelier(params['id']);
      }
    });
  }

  loadAtelier(id: number): void {
    this.loading = true;
    this.error = null;
    this.atelierService.getById(id).subscribe({
      next: (response: any) => {
        this.atelier = response.atelier || response;
        this.loading = false;
      },
      error: (err: any) => {
        this.error = 'Erreur lors du chargement de l\'atelier';
        console.error(err);
        this.loading = false;
      }
    });
  }

  editAtelier(): void {
    if (this.atelier?.id) {
      this.router.navigate(['/ateliers-hazem-el-ayech', this.atelier.id, 'edit']);
    }
  }

  deleteAtelier(): void {
    if (this.atelier?.id && confirm('Êtes-vous sûr de vouloir supprimer cet atelier ?')) {
      this.atelierService.delete(this.atelier.id).subscribe({
        next: () => {
          this.router.navigate(['/ateliers-hazem-el-ayech']);
        },
        error: (err: any) => {
          this.error = 'Erreur lors de la suppression';
          console.error(err);
        }
      });
    }
  }

  goBack(): void {
    this.router.navigate(['/ateliers-hazem-el-ayech']);
  }

  getStatusLabel(statut: boolean | undefined): string {
    return statut ? 'Actif' : 'Inactif';
  }
}
