import { LoadingService } from './loading.service';

describe('LoadingService', () => {
  it('keeps the overlay active until all concurrent requests finish', () => {
    const service = new LoadingService();

    service.begin();
    service.begin();
    expect(service.loading()).toBeTrue();

    service.end();
    expect(service.loading()).toBeTrue();

    service.end();
    expect(service.loading()).toBeFalse();
  });
});
